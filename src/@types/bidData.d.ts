interface BidDataObject {
  id: String;
  address: String,
  tokenId: String,
  bidder: String;
  price: Number;
  timeline: Number;
  accept?: Boolean;
}
