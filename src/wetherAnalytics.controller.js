import prisma from "./prisma.js";
import {fetchCurrentWeather, fetchForeCast} from "./wetherAnalytics.service.js";

export async function getCitiesAnalytics(req, res) {
    try {
        const { cities } = req.body;
        const result = [];
        for (let city of cities) {
            const currentData = await fetchCurrentWeather(city);
            console.log(currentData)
            await prisma.cityWeather.create({
                data: {
                    city: currentData.city,
                    country: currentData.country,
                    currentTemp: currentData.temp,
                    forecast: {}
                }
            })
            result.push(currentData)
        }
        const temprature = result.map(t => t.temp);
        const avg = temprature.reduce((a, b) => a + b, 0) / temprature.length;
        const lowest = result.reduce((a, b) => (b.temp < a.temp ? b : a));
        const highest = result.reduce((a, b) => (b.temp > a.temp ? b : a));
        return res.json({
            averageTemprature: avg,
            highestTemprature: highest,
            lowestTemprature: lowest,
            hottestCity: highest.city
        })
    }
    catch (error) {
        console.error(err);
        res.status(500).json({ message: "Error Fetching data" })
    }
}

export async function getSingleCity  (req, res)  {
    try {
        const city=req.params.name;
        const currentData=await fetchCurrentWeather(city);
        const forecast=await fetchForeCast(city);


        res.json({
            city,
            currenttemprature:currentData.temp,
            forecast:{
            min:forecast.min,
            max:forecast.max
            }
        })
        
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ message: "Error Fetching data" })
    }
}
