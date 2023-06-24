interface OrderDataObject {
  orderid: String;
  address: String;
  tokenId: String;
  seller: String;
  fiat: String;
  price: Number;
  timeline: Number;
  idEnded?: Boolean;
}
