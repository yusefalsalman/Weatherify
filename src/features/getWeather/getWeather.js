import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// import axios
import axios from "axios";

// import moment
import moment from "moment";
import "moment/locale/ar"; // Import Arabic locale
moment.locale("en"); // Set default locle to English

export const fetchWeather = createAsyncThunk(
  "fetchWeather",
  async (input, { rejectWithValue }) => {
    try {
      const cityName = await axios.get(
        `https://api.openweathermap.org/geo/1.0/direct?q=${input}&limit=1&appid=3d790bded38b3e087fe8454b3f1ab553`,
      );
      // console.log(cityName);
      if (cityName.data.length > 0) {
        localStorage.setItem("cityName", JSON.stringify(cityName.data[0].name));
        const { lat, lon } = cityName.data[0];
        let response = await axios.get(
          `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=3d790bded38b3e087fe8454b3f1ab553&units=metric`,
        );

        // set info
        let name = response.data.city.name;
        let temp = Math.round(response.data.list[0].main.temp);
        let feels_like = Math.round(response.data.list[0].main.feels_like);
        let main = response.data.list[0].weather[0].main;
        let humidity = response.data.list[0].main.humidity;
        let wind = response.data.list[0].wind.speed;

        const todayDate = moment().locale("en").format("YYYY-MM-DD");

        // filter the response to get the weather of another days
        let anotherDays = response.data.list.filter((day) => {
          return (
            day.dt_txt.includes("15:00:00") &&
            !day.dt_txt.includes(todayDate.split("T")[0])
          );
        });
        // console.log(anotherDays);

        // details of same day
        let details = response.data.list.filter((day) => {
          return day.dt_txt.includes(todayDate.split("T")[0]);
        });
        // console.log(details);

        return {
          name,
          temp,
          feels_like,
          main,
          humidity,
          wind,
          weatherIcon: `https://openweathermap.org/img/wn/${response.data.list[0].weather[0].icon}@2x.png`,
          anotherDays,
          details,
        };
      } else {
        return rejectWithValue("City not found");
      }
    } catch (error) {
      Error("Not found page ", error);
    }
  },
);

const initialState = {
  weather: 0,
  loader: false,
  dialog: false,
};

const weatherSlice = createSlice({
  name: "weather",
  initialState: initialState,
  reducers: {
    closeDialog: (current) => {
      current.dialog = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeather.pending, (state, action) => {
        state.loader = true;
        state.dialog = false;
      })
      .addCase(fetchWeather.fulfilled, (state, action) => {
        // console.log("======================", action);
        // Now the action in payload contains the weather data with returned from the async thunk
        state.loader = false;
        state.weather = action.payload; // here the info about city and his temp
        state.dialog = false;
      })
      .addCase(fetchWeather.rejected, (state, action) => {
        state.dialog = true;
        state.loader = false;
      });
  },
});

export let { closeDialog } = weatherSlice.actions;
export default weatherSlice.reducer;
