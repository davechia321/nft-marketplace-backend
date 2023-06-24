//During the test the env variable is set to test
process.env.NODE_ENV = "test";

import chai from "chai";
import chaiHttp from "chai-http";
import server from "../src/main";

chai.use(chaiHttp);
before(function (done) {
  this.timeout(3000);
  setTimeout(done, 2000);
});

describe("api-test", () => {
  describe("/platform api", () => {
    it("it show return message ==> ", async () => {
      await chai
        .request(server)
        .post("/api/search_collection")
        .send({
          address: "0xE77ccb961b3f5F39a6C9a6f5135407c378eD122d",
          // name: "NFT 0",
          // image:
          //   "https://ipfs.io/ipfs/QmeXhTXd37NdCtKwCkx89hyUN7cfvnQi2JHzszKhT1ysqQ",
          // covermage:
          //   "https://ipfs.io/ipfs/QmeXhTXd37NdCtKwCkx89hyUN7cfvnQi2JHzszKhT1ysqQ",
          // description: "NFT-collection-0",
          // owner: "0xEAA7Ca20e5ec139B2EBd4D5973eC4A679eA000ED",
          // royalty: 0,
        })
        .end((err, res) => {
          console.log(res.body);
        });
    });
    // it("it show return message ==> ", async () => {
    //     let res = await chai.request(server)
    //   .put('/api/submit_collction')
    //   .send({
    //       address: '0x20A890d00BAfbe6cc31Afd5c64656E6efA058B48',
    //       name: "NFT 0",
    //       image: "https://ipfs.io/ipfs/QmeXhTXd37NdCtKwCkx89hyUN7cfvnQi2JHzszKhT1ysqQ",
    //       covermage:"https://ipfs.io/ipfs/QmeXhTXd37NdCtKwCkx89hyUN7cfvnQi2JHzszKhT1ysqQ",
    //       description: "NFT-collection-0",
    //       owner:"0xEAA7Ca20e5ec139B2EBd4D5973eC4A679eA000ED",
    //       royalty: 0
    //   })
    //   .end((err, res)=>{
    //       console.log(res.body)
    //   });
    //   });
  });
});
