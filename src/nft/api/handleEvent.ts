import cron from "node-cron"

import { handleEvent } from "../../utils"
import blockChainDatas from "../data-access"
import PlatformDatas from "../../platform/data-access"
import platformService from "../../platform/services"
import { supportChainId, providers, routerContract } from "../contracts"
import { treasuryContract, cTokenContract } from "../contracts"
import { formatUnit } from "../../utils/bigmath"
import { parseUnit } from "../../utils/bigmath"
import { error } from "console"

export const blockchainHandler = () => {
  let chainId = supportChainId;
  let provider = providers[chainId];

  try {
    const handleDeposits = async (tx: any, id: string) => {
      try {
        let account = tx.args.from;
        let amount = tx.args.amount;
        let hash = tx.transactionHash;
        let blockNumber = tx.blockNumber;
        amount = formatUnit(amount, 18)

        /*---------------- update userBalance ---------------*/
        let history = await blockChainDatas.TxHistorysDB.findOne({
          filter: { hash: hash }
        })

        if (!history) {
          console.log(`Deposit require from ${account} amount ${amount} with hash ${hash} in block ${blockNumber}`);

          await platformService.updateBalance(account, amount)
          await blockChainDatas.TxHistorysDB.create({
            event: "Deposit",
            contract: treasuryContract.address,
            account: account,
            amount: amount,
            hash: hash,
          });

          // referralBonus event call
          eventEmitter.emit('referralBonus', account)

          // notification event call
          eventEmitter.emit('notification', {
            account: account,
            title: 'Deposit',
            content: `Deposit successed (${amount})`
          })
        }

        return
      } catch (err) {
        console.log(err.message ? err.message : "deposit failed")
        return
      }
    }

    const handleStake = async (tx: any, id: string) => {
      let to = tx.args.to;
      let from = tx.args.from;
      let value = tx.args.value;
      let hash = tx.transactionHash;
      let blockNumber = tx.blockNumber;
      value = formatUnit(value, 18)


      /*---------------- update userBalance ---------------*/
      const games = await PlatformDatas.GameDB.find({ filter: {} });
      let poolAddresses = games.map((game) => game.poolAddress);

      // stake(to == poolAddress) checking
      let stakeIndex = poolAddresses.indexOf(to);
      let unStakeIndex = poolAddresses.indexOf(from);
      let unAddr = poolAddresses[unStakeIndex]
      let addr = poolAddresses[stakeIndex]

      if (stakeIndex != -1 || unStakeIndex != -1) {
        console.log(`Transfer require from ${from} to ${to} amount ${value} with hash ${hash} in block ${blockNumber}`);

        if (stakeIndex != -1) {
          await platformService.updateGameBalance(addr, value)

          blockChainDatas.TxHistorysDB.create({
            event: "Stake",
            contract: poolAddresses[stakeIndex],
            account: from,
            amount: value,
            hash: hash,
          });
        }

        if (unStakeIndex != -1) {
          await platformService.updateGameBalance(unAddr, -1 * value)

          blockChainDatas.TxHistorysDB.create({
            event: "unStake",
            contract: poolAddresses[unStakeIndex],
            account: to,
            amount: value,
            hash: hash,
          });
        }
      }

      return;
    }

    const handleWithdraw = async () => {
      try {
        const withDrawRequests = await blockChainDatas.WithDrawDB.find({
          filter: { isCompleted: "pending" }
        });

        let _ids = withDrawRequests.map((withdrawRequest) => withdrawRequest._id).slice(0, 50);
        let _tos = withDrawRequests.map((withdrawRequest) => withdrawRequest.account).slice(0, 50);
        let _amounts = withDrawRequests.map((withdrawRequest) => {
          return parseUnit(withdrawRequest.amount, 18)
        }).slice(0, 50)
        if (_ids.length == 0) return;

        await blockChainDatas.WithDrawDB.updates({
          filter: { _ids: _ids, },
          update: {
            txHash: "sss",
            isCompleted: "Withdraw",
          }
        });

        let tx = await routerContract.batchWithdraw(_tos, _amounts).catch(async (err) => {
          console.log("WithDrawHandler ======= ", err);

          await blockChainDatas.WithDrawDB.updates({
            filter: { _ids: _ids, },
            update: {
              txHash: "sss",
              isCompleted: "pending",
            }
          });
        });

        if (tx) {
          await tx.wait();

          console.log(tx.hash);
          await blockChainDatas.WithDrawDB.updates({
            filter: { _ids: _ids, },
            update: {
              txHash: tx.hash,
              isCompleted: "Completed",
            }
          });

          withDrawRequests.forEach((withDrawData) => {
            const account = withDrawData.userAccount
            const amount = withDrawData.amount

            // notification event call
            eventEmitter.emit('notification', {
              account: account,
              title: 'WithDraw',
              content: `WidthDraw successed (${amount})`
            })
          })
        }
      } catch (err) {
        console.log("withdraw request error", err);
      }
    }

    const syncPoolCache = async () => {
      try {
        let poolCaches = await blockChainDatas.PoolCachesDB.find({ filter: {} })
        poolCaches = poolCaches.filter((poolCache) => Number(poolCache.cacheBalance) != 0)

        let game_ids = poolCaches.map((cashe) => cashe.game_id).slice(0, 50)
        let cacheBalances = poolCaches.map((cashe) => Number(cashe.cacheBalance)).slice(0, 50)
        let reserveBalance = cacheBalances.map((cacheBalance) => -1 * cacheBalance)

        // game win - cachBalance < 0 (insight from pool balance)
        let winStates = cacheBalances.map((cacheBalance) => cacheBalance < 0)
        let cacheAmount = cacheBalances.map((cacheB) => {
          let b = Number(Math.abs(cacheB))
          return parseUnit(b, 18)
        })

        if (game_ids.length == 0) return;

        await blockChainDatas.PoolCachesDB.updates(game_ids, reserveBalance)
        let tx = await routerContract.batchGameUpdate(game_ids, cacheAmount, winStates).catch(async () => {
          await blockChainDatas.PoolCachesDB.updates(game_ids, cacheBalances)
        })

        if (tx) {
          await tx.wait();
          console.log(tx.hash);
        } else {
          throw new Error("pool syncing error");
        }
      } catch (err) {
        console.log("pool syncing error", err);
      }
    }

    // handler start
    const handleStart = () => {
      handleEvent({
        times: 15,
        id: 0,
        provider: provider,
        contract: treasuryContract,
        event: "Deposit",
        handler: handleDeposits,
        BlockNumController: blockChainDatas.BlockNumDB,
      });

      handleEvent({
        times: 15,
        id: 1,
        provider: provider,
        contract: cTokenContract,
        event: "Transfer",
        handler: handleStake,
        BlockNumController: blockChainDatas.BlockNumDB,
      });

      handleEvent({
        times: 15,
        id: 0,
        provider: provider,
        contract: treasuryContract,
        event: "OnSale",
        handler: handleOnSale,
        BlockNumController: blockChainDatas.BlockNumDB,
      });

      cron.schedule("*/15 * * * * *", () => {
        handleWithdraw()
        syncPoolCache()
      });
    }

    handleStart();
  } catch (err) {
    console.log("blockchainhandler : ", err.message);
  }
}