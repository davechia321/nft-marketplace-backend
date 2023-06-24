import blockChainDatas from "../data-access"

const blockChainService = {
  // get total transaction amount
  getTotalAmountTX: async (filter: any) => {
    return blockChainDatas.TxHistorysDB.aggregate([{
      $match: filter
    }, {
      $project: {
        amount: {
          $convert: {
            input: '$amount',
            to: 'double',
            onError: 0.0,
            onNull: 0.0
          }
        }
      }
    }, {
      $group: {
        _id: null,
        total: { $sum: `$amount` }
      }
    }, {
      $limit: 1
    }])
  }

}

export default blockChainService