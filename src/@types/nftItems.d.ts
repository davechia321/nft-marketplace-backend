interface NftItemsDataObject {
  address: String;
  tokenId: String;
  owner: String;
  metadata: {
    name: String;
    description: String;
    image: String;
    backgound_color: String;
    external_url: String;
    attributes: String;
    animation_url: String;
    youtube_url: String;
  };
  isOnSale?: Boolean;
}
