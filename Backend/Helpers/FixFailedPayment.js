export const fixFailedPayment = async (order) => {
    try{
  await orderModel.updateOne(
    {
      _id: order._id,
      paymentStatus: "PROCESSING"
    },
    {
      paymentStatus: "FAILED",
      orderStatus: "CANCELLED"
    }
  );
}
catch(err){
    throw err;
}
}
