import express from "express";
import Auth from "./auth";
import platformController from "./platform/controllers";
import { FunctionFragment } from "ethers/lib/utils";

const Routes = async (router: express.Router) => {

	//user
	router.post("/signup/register", Auth.controllers.signup);
	router.post("/login", Auth.controllers.login);
	router.post('/submit_collection', platformController.SubmitCollection);
	router.post('/edit_collection', platformController.EditCollection);
	router.post('/edit_profile', platformController.EditProfile);
	router.post('/search_collection', platformController.CollectionSearch);
	router.post('/search_nft', platformController.NftSearch);
	router.post('/search_user', platformController.UserSearch);
	router.get('*', function(req:any, res:any){
		res.status(404).send('Unexpected URL    Try again');
	})
}

export { Routes };