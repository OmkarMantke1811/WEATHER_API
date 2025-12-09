import express from "express"
import  {getCitiesAnalytics,getSingleCity}  from "./wetherAnalytics.controller.js";

const route = express.Router();

route.post('/analytics/cities', getCitiesAnalytics);
route.get('/analytics/city/:name', getSingleCity)

export default route;
