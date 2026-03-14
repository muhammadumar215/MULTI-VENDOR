const orderModel = require('../Models/OrderModel');
const {finalizeRefundInternal} = require('./finalizeRefundIntenal');

const reconcileRefunds = async () => {
  const TEN_MINUTES_AGO = new Date(Date.now() - 10 * 60 * 1000);

  const stuckOrders = await orderModel.find({
    refundStatus: "PROCESSING",
    updatedAt: { $lt: TEN_MINUTES_AGO }
  });

  for (const order of stuckOrders) {
    try {
      /**
       * Re-run INTERNAL finalize logic
       * (same as manual retry)
       */
      await finalizeRefundInternal(order._id);

    } catch (err) {
      // Last-resort safety
      await orderModel.updateOne(
        { _id: order._id },
        {
          refundStatus: "FAILED",
          refundError: "Reconciliation failed"
        }
      );
    }
  }
};

module.exports = {reconcileRefunds};
