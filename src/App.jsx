import React from "react";
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormControlLabel,
  Checkbox,
  Box,
} from "@mui/material";
import "./App.css";

class App extends React.Component {


  render () {
    
  return (
    <>
      <Box className="gatsby-bg">
        <Container maxWidth="sm" sx={{ py: 8 }}>
          <Paper className="gatsby-paper" elevation={0}>
            <Typography variant="h3" className="gatsby-title">
              РЕГИСТРАЦИЯ
            </Typography>
            <Box
              component="form"
              noValidate
              sx={{ display: "flex", flexDirection: "column", gap: 3 }}
            >
              <TextField
                label="Имя пользователя"
                variant="standard"
                className="gatsby-input"
                fullWidth
              />

              <TextField
                label="Email"
                variant="standard"
                className="gatsby-input"
                fullWidth
              />

              <FormControl
                fullWidth
                variant="standard"
                className="gatsby-input"
              >
                <InputLabel>Страна</InputLabel>
                <Select value="">
                  <MenuItem value="">
                    <em>Выберите страну</em>
                  </MenuItem>
                  {/* Здесь будет итерация по странам из state */}
                </Select>
              </FormControl>

              <FormControl
                fullWidth
                variant="standard"
                className="gatsby-input"
              >
                <InputLabel>Город</InputLabel>
                <Select value="">
                  <MenuItem value="">
                    <em>Сначала выберите страну</em>
                  </MenuItem>
                </Select>
              </FormControl>

              <Box>
                <FormControlLabel
                  control={<Checkbox className="gatsby-checkbox" />}
                  label="Добавить телефон"
                />
                <TextField
                  label="Телефон"
                  variant="standard"
                  className="gatsby-input"
                  fullWidth
                  sx={{ mt: 1 }}
                />
              </Box>

              <Button variant="contained" className="gatsby-button" fullWidth>
                ОТПРАВИТЬ
              </Button>
            </Box>
          </Paper>
        </Container>
      </Box>
    </>
  );
}
}

export default App;
