import cron from "node-cron";

import { fromBigNum, handleEvent, getValidHttpUrl } from "../../utils";
import blockChainDatas from "../data-access";
import PlatformDatas from "../../platform/data-access";
import MarketplaceData from "../../marketplace/data-access";
import { supportChainId, providers, makeNFTContract } from "../contracts";
import { marketplaceContract } from "../contracts";
import { formatUnit } from "../../utils/bigmath";
import { parseUnit } from "../../utils/bigmath";
import { error, time } from "console";
import { ethers } from "ethers";
import axios from "axios";
import { fileURLToPath } from "url";
import setlog from "../../utils/setlog";

export const blockchainHandler = () => {
  let chainId = supportChainId;
  let provider = providers[chainId];

  try {
    // ethers.constants.AddressZero
    // create collection handler

    // nft transfer handler
    const handleMintNFT = async (tx: any, id: string) => {
      try {
        const collectionAddress = ethers.utils.getAddress(tx.address);
        const toAdd = tx.args.to;
        const hash = tx.blockHash;
        const fromAdd = tx.args.from;
        const tokenId: string = fromBigNum(tx.args.tokenId, 0);

        const checkTx = await blockChainDatas.TxHistorysDB.findOne({
          filter: { hash: hash, event: id },
        });

        if (!checkTx) {
          blockChainDatas.TxHistorysDB.create({
            event: `nfttranster${collectionAddress}`,
            contract: collectionAddress,
            account: fromAdd,
            amount: 0,
            hash: hash,
          });

          console.log(
            `NFT mint create from ${fromAdd} to ${toAdd} tokenID ${tokenId}`
          );

          const owner = await PlatformDatas.NftItemDB.findOne({
            filter: {
              owner: fromAdd,
              tokenId: tokenId,
            },
          });

          const contract = makeNFTContract(collectionAddress);
          const tokenUri = getValidHttpUrl(await contract.tokenURI(tokenId));
          const metadata = await axios.get(tokenUri);
          const data = metadata.data;

          if (owner) {
            await PlatformDatas.NftItemDB.update({
              filter: { owner: fromAdd, tokenId: tokenId },
              update: { owner: toAdd },
            });
          } else {
            await PlatformDatas.NftItemDB.create({
              owner: toAdd,
              address: collectionAddress,
              tokenId: tokenId,
              metadata: {
                name: data.name,
                description: data.description,
                image: data.image,
                backgound_color: data.backgound_color,
                external_url: data.external_url,
                attributes: data.attributes,
                animation_url: data.animation_url,
                youtube_url: data.youtube_url,
              },
            });
          }
          return;
        } else {
          // setlog("nftMint", "already called this tx");
        }
      } catch (err) {
        console.log(err.message);
      }
    };

    const handleOrderCreated = async (tx: any, id: string) => {
      try {
        const hash = tx.blockHash;
        const checkTx = await blockChainDatas.TxHistorysDB.findOne({
          filter: { hash: hash, event: id },
        });
        if (!checkTx) {
          console.log("orderCreated");
          const orderid = tx.args.id;
          const seller = tx.args.seller;
          const address = tx.args.nftAddress;
          const tokenId: string = fromBigNum(tx.args.assetId, 0);
          const fiat = tx.args.acceptedToken;
          let price = tx.args.priceInWei;
          const timeline = tx.args.expiresAt;
          price = Number(fromBigNum(price));

          blockChainDatas.TxHistorysDB.create({
            event: id,
            contract: "marketplaceContract",
            account: address,
            amount: 0,
            hash: hash,
          });
          //vailidate order
          const order = await MarketplaceData.OrderDB.findOne({
            filter: { orderid: orderid, address: address },
          });
          if (order) {
            await MarketplaceData.OrderDB.update({
              filter: { orderid: orderid, address: address },
              update: { fiat: fiat, price: price, timeline: timeline },
            });

            console.log(`orderUpdate ${orderid} ${price}`);

            return;
          }
          await MarketplaceData.OrderDB.create({
            orderid: orderid,
            seller: seller,
            address: address,
            tokenId: tokenId,
            fiat: fiat,
            price: price,
            timeline: timeline,
          });
          console.log(`orderCreate ${orderid}`);
        }

        return;
      } catch (error) {
        console.log(error.message);
      }
    };

    const handleOrderUpdated = async (tx: any, id: string) => {
      try {
        const hash = tx.blockHash;
        const checkTx = await blockChainDatas.TxHistorysDB.findOne({
          filter: { hash: hash, event: id },
        });
        if (!checkTx) {
          console.log("orderUpdated");
          const orderid = tx.args.id;
          let price = tx.args.priceInWei;
          const timeline = tx.args.expiresAt;
          price = Number(fromBigNum(price));
          blockChainDatas.TxHistorysDB.create({
            event: id,
            contract: "marketplaceContract",
            account: orderid,
            amount: 0,
            hash: hash,
          });
          //vailidate order
          const order = MarketplaceData.OrderDB.findOne({
            filter: { orderid: orderid },
          });
          if (!order) {
            return;
          }

          await MarketplaceData.OrderDB.update({
            filter: { orderid: orderid },
            update: { price: price, timeline: timeline },
          });
          console.log(`orderUpdate ${orderid} ${price}`);
        }

        return;
      } catch (error) {
        console.log(error);
      }
    };

    const handleOrderCancelled = async (tx: any, id: string) => {
      try {
        const hash = tx.blockHash;
        const checkTx = await blockChainDatas.TxHistorysDB.findOne({
          filter: { hash: hash, event: id },
        });

        if (!checkTx) {
          console.log("orderCancelled");
          const orderid = tx.args.id;

          blockChainDatas.TxHistorysDB.create({
            event: id,
            contract: "marketplaceContract",
            account: orderid,
            amount: 0,
            hash: hash,
          });
          const order = await MarketplaceData.OrderDB.findOne({
            filter: { orderid: orderid },
          });

          if (!order) {
            return;
          }
          let address = order.address;
          let tokenId = order.tokenId;

          await MarketplaceData.OrderDB.remove({
            filter: { orderid: orderid },
          });
          await MarketplaceData.BidDB.remove({
            filter: { address: address, tokenId: tokenId },
          });

          console.log(`orderCancelled ${orderid}`);
        }
        return;
      } catch (error) {
        console.log(error);
      }
    };

    const handleBidCreated = async (tx: any, id: string) => {
      try {
        const hash = tx.blockHash;
        const checkTx = await blockChainDatas.TxHistorysDB.findOne({
          filter: { hash: hash, event: id },
        });
        if (!checkTx) {
          console.log("bidCreated");
          const bidid = tx.args.id;
          const address = tx.args.nftAddress;
          const tokenId: string = fromBigNum(tx.args.assetId, 0);
          const bidder = tx.args.bidder;
          let price = tx.args.priceInWei;
          const timeline = tx.args.expiresAt;
          price = Number(fromBigNum(price));

          blockChainDatas.TxHistorysDB.create({
            event: id,
            contract: "marketplaceContract",
            account: address,
            amount: 0,
            hash: hash,
          });

          // check validate order available
          const order = await MarketplaceData.OrderDB.findOne({
            filter: { address: address, tokenId: tokenId },
          });

          if (!order) {
            return;
          }

          const oldbid = await MarketplaceData.BidDB.findOne({
            filter: { address: address, tokenId: tokenId, id: bidid },
          });

          if (oldbid) {
            await MarketplaceData.BidDB.update({
              filter: { address: address, tokenId: tokenId, id: bidid },
              update: {
                price: price,
                timeline: timeline,
              },
            });
            console.log(`bidUpdated ${bidid} ${price}`);
            return;
          }

          await MarketplaceData.BidDB.create({
            id: bidid,
            address: address,
            tokenId: tokenId,
            bidder: bidder,
            price: price,
            timeline: timeline,
          });
          console.log(`bidCreated ${bidid}`);
        }

        return;
      } catch (error) {
        console.log(error);
      }
    };

    const handleBidAccepted = async (tx: any, id: string) => {
      try {
        const hash = tx.blockHash;
        const checkTx = await blockChainDatas.TxHistorysDB.findOne({
          filter: { hash: hash, event: id },
        });
        if (!checkTx) {
          const bidid = tx.args.id;
          console.log(`bidAccepted ${bidid}`);

          blockChainDatas.TxHistorysDB.create({
            event: id,
            contract: "marketplaceContract",
            account: bidid,
            amount: 0,
            hash: hash,
          });

          const bid = await MarketplaceData.BidDB.findOne({
            filter: { id: bidid },
          });

          if (bid) {
            const address = bid.address;
            const tokenId = bid.tokenId;

            const order = await MarketplaceData.OrderDB.findOne({
              filter: { address: address, tokenId: tokenId },
            });

            if (order) {
              const bidder = bid.bidder;
              const seller = order.seller;
              const price = bid.price;

              await MarketplaceData.SaleHistoryDB.create({
                address: address,
                tokenId: tokenId,
                price: price,
                from: seller,
                to: bidder,
              });

              await MarketplaceData.OrderDB.remove({
                filter: { address: address, tokenId: tokenId },
              });
              await MarketplaceData.BidDB.remove({
                filter: { address: address, tokenId: tokenId },
              });
              console.log(`bidAccepted ${seller}  to ${bidder}`);
            }
          }

          console.log("bidAccepted Finish");
        }

        return;
      } catch (error) {
        console.log(error);
      }
    };

    const handleBidCancelled = async (tx: any, id: string) => {
      try {
        const hash = tx.blockHash;
        const checkTx = await blockChainDatas.TxHistorysDB.findOne({
          filter: { hash: hash, event: id },
        });
        if (!checkTx) {
          console.log("bidCancelled");
          const bidid = tx.args.id;
          blockChainDatas.TxHistorysDB.create({
            event: id,
            contract: "marketplaceContract",
            account: bidid,
            amount: 0,
            hash: hash,
          });
          // let address = tx.args.address;
          // let tokenId = tx.args.tokenId;

          const bid = await MarketplaceData.BidDB.findOne({
            filter: { id: bidid },
          });

          if (bid) {
            await MarketplaceData.BidDB.remove({
              filter: { id: bidid },
            });
          }
          console.log(`bidCancelled ${bidid}`);
        }

        return;
      } catch (error) {
        console.log(error);
      }
    };

    const handleBuyCreated = async (tx: any, id: string) => {
      try {
        const hash = tx.blockHash;
        const checkTx = await blockChainDatas.TxHistorysDB.findOne({
          filter: { hash: hash, event: id },
        });
        if (!checkTx) {
          console.log("buyCreated");
          const address = tx.args.nftAddress;
          const tokenId: string = fromBigNum(tx.args.assetId, 0);
          const bidder = tx.args.bidder;
          const seller = tx.args.seller;
          let price = tx.args.priceInWei;
          price = Number(fromBigNum(price));

          blockChainDatas.TxHistorysDB.create({
            event: id,
            contract: "marketplaceContract",
            account: address,
            amount: 0,
            hash: hash,
          });

          // validate available buy state
          const order = await MarketplaceData.OrderDB.findOne({
            filter: { address: address, tokenId: tokenId },
          });

          if (!order) {
            console.log('no order');
            return;
          }

          await MarketplaceData.SaleHistoryDB.create({
            address: address,
            tokenId: tokenId,
            from: seller,
            to: bidder,
            price: price,
          });

          await MarketplaceData.OrderDB.remove({
            filter: { address: address, tokenId: tokenId },
          });

          console.log(`buyCreated ${seller}  to  ${bidder}`);
        }

        return;
      } catch (error) {
        console.log(error);
      }
    };

    const handleStart = () => {
      handleEvent({
        times: 15,
        id: "OrderCreated",
        provider: provider,
        contract: marketplaceContract,
        event: "OrderCreated",
        handler: handleOrderCreated,
        BlockNumController: blockChainDatas.BlockNumDB,
      });

      handleEvent({
        times: 15,
        id: "OrderUpdated",
        provider: provider,
        contract: marketplaceContract,
        event: "OrderUpdated",
        handler: handleOrderUpdated,
        BlockNumController: blockChainDatas.BlockNumDB,
      });

      handleEvent({
        times: 15,
        id: "OrderCancelled",
        provider: provider,
        contract: marketplaceContract,
        event: "OrderCancelled",
        handler: handleOrderCancelled,
        BlockNumController: blockChainDatas.BlockNumDB,
      });

      handleEvent({
        times: 15,
        id: "BidCreated",
        provider: provider,
        contract: marketplaceContract,
        event: "BidCreated",
        handler: handleBidCreated,
        BlockNumController: blockChainDatas.BlockNumDB,
      });

      handleEvent({
        times: 15,
        id: "BidAccepted",
        provider: provider,
        contract: marketplaceContract,
        event: "BidAccepted",
        handler: handleBidAccepted,
        BlockNumController: blockChainDatas.BlockNumDB,
      });

      handleEvent({
        times: 15,
        id: "BidCancelled",
        provider: provider,
        contract: marketplaceContract,
        event: "BidCancelled",
        handler: handleBidCancelled,
        BlockNumController: blockChainDatas.BlockNumDB,
      });

      handleEvent({
        times: 15,
        id: "BuyCreated",
        provider: provider,
        contract: marketplaceContract,
        event: "BuyCreated",
        handler: handleBuyCreated,
        BlockNumController: blockChainDatas.BlockNumDB,
      });

      const nftEventHandlers = async () => {
        const collections = await PlatformDatas.CollectionDB.find({
          filter: {},
        });

        if (collections.length) {
          collections.forEach((collection: CollectionDataObject) => {
            const addr = collection.address;
            const NFTContract = makeNFTContract(addr);

            handleEvent({
              times: 15,
              id: `nfttranster${addr}`,
              provider: provider,
              contract: NFTContract,
              event: "Transfer",
              handler: handleMintNFT,
              BlockNumController: blockChainDatas.BlockNumDB,
            });
          });
        }
      };
      nftEventHandlers();
    };

    handleStart();
  } catch (err) {
    console.log("blockchainhandler : ", err.message);
  }
};
