import axios from "axios"

export const fetchCurrentWeather = async (city) => {

    try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.API_KEY}&units=metric`;

        const res = await axios.get(url);

        return {
            city: res.data.name,
            country: res.data.sys.country,
            temp: res.data.main.temp
        }
    } catch (error) {
        throw new Error("failed to fetch wether")
    }
}


export const fetchForeCast = async (city) => {
    try {
        const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${process.env.API_KEY}&units=metric`;
        const res = await axios.get(url);
        const temps = res.data.list.map(entry => entry.main.temp);
        const min = Math.min(...temps);
        const max = Math.max(...temps);

        return {
            min, max, raw: res.data.list
        }
    } catch (error) {
        throw new Error("failed to fetch forecast")
    }
}

