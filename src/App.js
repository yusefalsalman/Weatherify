// import style
import "./App.css";

// redux imports
import { useSelector, useDispatch } from "react-redux";

/* ------------------ in this app the laibraries used are ------------------ */
// MUI for the UI
// axios for fetching data from the API
// moment for handling dates and times
// i18next for handling translations
// redux

// import MUI's
import { createTheme, ThemeProvider } from "@mui/material/styles";
import Container from "@mui/material/Container";
import CardContent from "@mui/material/CardContent";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import CloudIcon from "@mui/icons-material/Cloud";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import SearchIcon from "@mui/icons-material/Search";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";

// Dialog
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

// React imports
import { useEffect, useState } from "react";

// fetch imports
import { fetchWeather } from "./features/getWeather/getWeather";
import { closeDialog } from "./features/getWeather/getWeather";

// import i18next
import { useTranslation } from "react-i18next";

// import moment
import moment from "moment";
import "moment/locale/ar"; // Import Arabic locale
moment.locale("en"); // Set default locle to English

function App() {
  // localStorage.clear();

  /* ========= states ========= */
  // useSelector
  // respone data
  let resultWeather = useSelector((state) => state.weatherSlice.weather);
  console.log("resultWeather", resultWeather);

  let DialogResult = useSelector((state) => state.weatherSlice.dialog);
  console.log("DialogResult", DialogResult);

  // loader
  let isLoader = useSelector((state) => state.weatherSlice.loader);

  // useDispatch
  let dispatch = useDispatch();

  // translation hook
  const { t, i18n } = useTranslation();

  // input state
  let [input, setInput] = useState("");

  // language state - initialize from i18n
  let [language, setLanguage] = useState(i18n.language || "en");

  /*  Event Handlers  */
  function handleLanguageChange() {
    if (language === "en") {
      setLanguage("ar");
      i18n.changeLanguage("ar");
      moment.locale("ar");
    } else {
      setLanguage("en");
      i18n.changeLanguage("en");
      moment.locale("en");
    }
  }

  function handleClose() {
    dispatch(closeDialog());
  }
  /* ======= Event Handlers ======= */

  // themes
  const theme = createTheme({
    typography: {
      fontFamily: "IBM",
    },
  });

  let anotherDaysJSX = resultWeather.anotherDays?.map((day, index) => {
    return (
      <div
        key={index}
        className="otherDays"
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.1)",
          borderRadius: "14px",
          display: "flex",
          alignItems: "center",
          flexDirection: "column",
          justifyContent: "center",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            borderBottom: "1px solid #5a5a66",
            paddingBottom: "10px",
          }}
        >
          <p style={{ fontSize: "18px", marginBottom: "10px" }}>
            {moment(day.dt_txt.split(" ")[0], "YYYY-MM-DD").format(
              "ddd, D MMM",
            )}
          </p>

          <p
            style={{
              fontSize: "22px",
              fontWeight: "500",
              color: " rgb(160, 159, 232)",
            }}
          >
            {Math.round(day.main.temp)}°C
          </p>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <img
            style={{ width: "90px", height: "90px" }}
            src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
            alt="Weather icon"
          />
          <p
            style={{
              marginBottom: "20px",
              fontSize: "20px",
              color: " rgb(160, 159, 232)",
              fontWeight: "600",
              textAlign: "center",
            }}
          >
            {t(day.weather[0].main)}
          </p>
        </div>
      </div>
    );
  });

  let currentDayJSX = resultWeather.details?.map((day, index) => {
    return (
      <div
        className="card-item"
        style={{
          background: " linear-gradient(to bottom right, #465673, #313f56)",
          borderRadius: "15px",
          marginBottom: "10px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
          overflow: "hidden",
        }}
        key={index}
      >
        <Container
          sx={{
            paddingLeft: { sm: language === "en" ? "10px" : "none" },
            paddingRight: { sm: language === "ar" ? "10px" : "none" },
          }}
        >
          {/* Time => this line format the time to 12-hour format */}
          <p style={{ fontSize: "20px" }}>
            {moment(day.dt_txt.split(" ")[1], "HH:mm:ss").format("h A")}
          </p>
          <p style={{ fontSize: "25px", fontWeight: "600" }}>
            {Math.round(day.main.temp)}°C
          </p>
          <span style={{ fontSize: "20px" }}>{t(day.weather[0].main)}</span>
        </Container>
        <img
          sx={{
            width: "120px",
            height: "120px",
          }}
          src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
          alt="Weather icon"
        />
      </div>
    );
  });

  // useEffects
  useEffect(() => {
    const currentLang = i18n.language || "en";
    setLanguage(currentLang);
    moment.locale(currentLang); // Set moment locale on mount
    dispatch(fetchWeather(localStorage.getItem("cityName")));
  }, []);

  function handleSearchClick() {
    if (input.trim() === "") return;
    dispatch(fetchWeather(input));
    setInput("");
  }

  return (
    <ThemeProvider theme={theme}>
      <div className="App" style={{ minHeight: "100vh" }}>
        <Container
          maxWidth="md"
          sx={{
            color: "white",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
            padding: "20px",
          }}
        >
          {/* Dialog */}
          <Dialog
            open={DialogResult}
            onClose={handleClose}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
            role="alertdialog"
            sx={{ textAlign: "center" }}
          >
            <DialogTitle id="alert-dialog-title" sx={{ color: "red" }}>
              {t("City Not Found")}
            </DialogTitle>
            <DialogContent>
              <DialogContentText id="alert-dialog-description">
                {t("The city you searched for was not found. Please try again")}
              </DialogContentText>
            </DialogContent>
          </Dialog>
          {/* === Dialog === */}

          {/* Card */}
          <CardContent
            dir={language === "ar" ? "rtl" : "ltr"}
            sx={{
              padding: "20px",
              width: "100%",
              backgroundColor: "rgb(59, 66, 91)",
              borderRadius: "10px",
              position: "relative",
              boxShadow: "0 10px 30px rgba(0, 0, 0, 0.5)",
            }}
          >
            {/* Heading */}
            <div className="head" style={{ marginBottom: "20px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    display: "flex",
                  }}
                >
                  <CloudIcon sx={{ fontSize: "40px", margin: " 0 10px" }} />
                  <h1>{t("Weatherify")}</h1>
                </div>
                {/* Translate */}
                <div style={{}}>
                  <Button
                    sx={{
                      fontSize: "16px",
                      backgroundColor: "rgb(92, 114, 179)",
                    }}
                    variant="contained"
                    onClick={handleLanguageChange}
                  >
                    {language === "en" ? t("عربي") : t("English")}
                  </Button>
                </div>
                {/* === Translate === */}
              </div>
              {/* Inputs */}
              <div
                style={{
                  justifyContent: "space-between",
                  gap: "10px",
                  marginTop: "20px",
                }}
              >
                {/* Search Field */}
                <TextField
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  id="standard-basic"
                  label={<SearchIcon />}
                  variant="outlined"
                  color="info"
                  sx={{
                    color: "green",
                    width: { xs: "100%", sm: "70%" },
                    backgroundColor: "rgb(66, 74, 98)",
                    borderRadius: "5px",
                    transition: "0.3s linear",
                    "& .MuiInputBase-input": { color: "white" },
                    "& .MuiInputLabel-root": { color: "white" },
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": {
                        borderColor: "rgb(66, 74, 98)",
                      },
                      "&:hover fieldset": {
                        borderColor: "rgb(92, 114, 179)",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "rgb(92, 114, 179)",
                      },
                    },
                  }}
                />
                {/* === Search Field === */}
                {/* Button */}
                <Button
                  variant="contained"
                  onClick={handleSearchClick}
                  sx={{
                    width: { xs: "100%", sm: "29%" },
                    height: "56px",
                    marginTop: { xs: "10px", sm: "0" },
                    marginLeft: language === "en" ? { sm: "5px" } : "0",
                    marginRight: language === "ar" ? { sm: "5px" } : "0",
                    backgroundColor: "rgb(75, 84, 110)",
                    fontSize: "22px",
                  }}
                  disabled={input.trim() === ""}
                >
                  {t("Search")}
                </Button>
                {/* === Button === */}
              </div>
              {/* === Inputs === */}
            </div>
            {/* === Heading === */}
            <Divider color={"#333"} />

            {/* Content Weather */}
            <div style={{ position: "relative" }}>
              {/* Loader */}

              {isLoader === true ? (
                <div
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: "100%",
                    height: "100%",
                    backgroundColor: "rgba(0, 0, 0, 0.6)",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    borderRadius: "10px",
                  }}
                >
                  <CircularProgress
                    color="secondary"
                    aria-label="Loading…"
                    size={70}
                  />
                </div>
              ) : (
                ""
              )}
              {/* === Loader === */}
              {/* Content */}
              <div
                style={{
                  marginTop: "20px",
                  background:
                    "radial-gradient(circle at center, #212a44 0%, #353c4e 100%)",
                  borderRadius: "10px",
                  padding: "20px",
                  boxShadow: "0 10px 30px rgba(0, 0, 0, 0.5)",
                }}
              >
                <Grid container spacing={1}>
                  {/* Current Day */}
                  <Grid
                    size={{ xs: 12, md: 8 }}
                    sx={{
                      textAlign: {
                        xs: "center",
                        md: language === "ar" ? "right" : "left",
                      },
                    }}
                  >
                    <div>
                      <Typography
                        variant="h5"
                        sx={{
                          backgroundColor: "rgb(75, 84, 110)",
                          width: "90px",
                          marginBottom: "10px",
                          padding: "10px",
                          borderRadius: "5px",
                          textAlign: "center",
                          margin: { xs: "20px auto", md: "20px 0px" },
                        }}
                      >
                        {t("Today")}
                      </Typography>
                      <h2>{resultWeather.name}</h2>
                      <Container
                        sx={{
                          display: "flex",
                          justifyContent: { xs: "center", md: "start" },
                          alignItems: "center",
                          gap: "20px",
                        }}
                      >
                        <span style={{ fontSize: "55px", fontWeight: "600" }}>
                          {resultWeather.temp !== null &&
                          resultWeather.temp !== undefined
                            ? `${resultWeather.temp}°C`
                            : "N/A"}{" "}
                        </span>
                        {resultWeather.weatherIcon !== null &&
                        resultWeather.weatherIcon !== undefined ? (
                          <img
                            style={{ width: "120px", height: "120px" }}
                            src={resultWeather.weatherIcon}
                            alt="Weather Icon"
                          />
                        ) : (
                          ""
                        )}
                      </Container>
                    </div>
                    <div className="info">
                      <p>{resultWeather.description}</p>
                      <p>{t(resultWeather.main)}</p>
                      <p>
                        {t("Visibility")}: {resultWeather.visibility} m
                      </p>
                      <p>
                        {t("Feels like")}: {resultWeather.feels_like}°C
                      </p>
                      <p>
                        {t("Humidity")}: {resultWeather.humidity}%
                      </p>
                      <p>
                        {t("Wind")}: {resultWeather.wind_speed} km/h
                      </p>
                    </div>
                  </Grid>
                  {/* === Current Day === */}
                  {/* details */}
                  <Grid
                    size={{ xs: 12, md: 4 }}
                    className="details"
                    sx={{
                      borderLeft: {
                        md: language === "en" ? "1px solid #5a5a66" : "none",
                      },
                      borderRight: {
                        md: language === "ar" ? "1px solid #5a5a66" : "none",
                      },
                    }}
                  >
                    <h3 style={{ textAlign: "center", marginBottom: "20px" }}>
                      {t("Details Hourly Forecast")}
                    </h3>
                    <div
                      style={{
                        overflowY: "auto",
                        height: "360px",
                        padding: "10px",
                      }}
                    >
                      {/* current day JSX */}
                      {currentDayJSX}
                    </div>
                  </Grid>
                  {/* === Details === */}
                </Grid>
              </div>
              {/* === Content === */}
              {/* another Day */}
              <div
                style={{
                  marginTop: "20px",
                  padding: "20px",
                  background:
                    "radial-gradient(circle at center, #293456 0%, #353c4e 100%)",
                  boxShadow: "0 10px 30px rgba(0, 0, 0, 0.5)",
                  borderRadius: "10px",
                }}
              >
                <Typography
                  variant="h5"
                  sx={{
                    backgroundColor: "rgb(75, 84, 110)",
                    width: "120px",
                    marginBottom: "10px",
                    padding: "10px",
                    borderRadius: "5px",
                    textAlign: "center",
                    margin: { xs: "20px auto", md: "20px 0px" },
                  }}
                >
                  {t("Next Days")}
                </Typography>
                {/* Another Days */}
                <div
                  className="other"
                  style={{
                    display: "flex",
                    flexWrap: "nowrap",
                    gap: "10px",
                    overflowX: "auto",
                    padding: "15px",
                  }}
                >
                  {anotherDaysJSX}
                </div>
                {/* === Another Days === */}
              </div>
              {/* === another Day === */}
            </div>
            {/* === Content Weather === */}
          </CardContent>
          {/* powered by OpenWeatherMap */}
          {/* === Footer Section === */}
          <Box
            sx={{
              marginTop: "20px",
              padding: "20px",
              background:
                "radial-gradient(circle at center, #293456 0%, #353c4e 100%)",
              boxShadow: "0 10px 30px rgba(0, 0, 0, 0.5)",
              borderRadius: "10px",
              width: "100%",
              textAlign: "center",
            }}
          >
            <Typography
              variant="body1"
              sx={{
                fontSize: "16px",
                fontWeight: "500",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexWrap: "wrap",
                gap: "5px",
              }}
            >
              ☀️ © 2026 <span style={{ color: "#fdd835" }}>Weatherify</span> -
              Crafted by <span style={{ color: "#4fc3f7" }}>Yousef Salman</span>{" "}
              | Powered by OpenWeatherMap
            </Typography>
            <Box
              sx={{
                marginTop: "15px",
                display: "flex",
                justifyContent: "center",
                gap: "20px",
                "& svg": {
                  fontSize: "28px",
                  cursor: "pointer",
                  transition: "0.3s transform ease",
                  "&:hover": {
                    transform: "scale(1.2)",
                  },
                },
              }}
            >
              <a
                href="https://www.instagram.com/yusef.alsalman/"
                target="_blank"
                style={{ color: "#E4405F" }}
              >
                <i className="fab fa-instagram"></i>
              </a>
              <a
                href="https://www.facebook.com/yousef.salman.96586"
                target="_blank"
                style={{ color: "#1877F2" }}
              >
                <i className="fab fa-facebook"></i>
              </a>
              <a
                href="https://www.linkedin.com/in/yousef-salman-27b19a33a"
                target="_blank"
                style={{ color: "#0A66C2" }}
              >
                <i className="fab fa-linkedin"></i>
              </a>
              <a
                href="https://github.com/yusefalsalman"
                target="_blank"
                style={{ color: "white" }}
              >
                <i className="fab fa-github"></i>
              </a>
            </Box>
          </Box>
          {/* === powered by OpenWeatherMap === */}

          {/* === Card === */}
        </Container>
      </div>
    </ThemeProvider>
  );
}

export default App;
