

const retryRefund = async (req, res) => {
    const { orderId } = req.body;
    const order = await orderModel.findOneAndUpdate({
            _id: orderId,
            refundStatus: "FAILED"
        },
        { 
            refundStatus: "PROCESSING"
        },
    { new: true }
  );

  if (!order) {
    return res.status(400).json({ success: false });
  }

  // REQUIRED STEP
  await finalizeRefundInternal(orderId);

  return res.json({ success: true });
};


module.exports = {retryRefund};