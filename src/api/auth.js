import { ENV } from "../utils/constants";
//import ENV from "./index";

export class Auth {
    baseApi = ENV.BASE_API;

    async register(data) {
        try {
            const url = `${this.baseApi}/${ENV.API_ROUTES.REGISTER}`;
            const params = {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email: data.email,
                    password: data.password,
                }),
            };
            //console.log(params);
            const response = await fetch(url, params);
            const result = await response.json();

            if (response.status !== 200) throw result;

            return result;
        } catch (error) {
            throw error;
        }
    }



    //Login

    async login(data) {
    try {
      const url = `${this.baseApi}/${ENV.API_ROUTES.LOGIN}`;
      const params = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      };

      const response = await fetch(url, params);
      const result = await response.json();

      if (response.status !== 200) throw result;

      return result;
    } catch (error) {
      throw error;
    }
  }

//Sesión completa de usuario


async refreshAccessToken(refreshToken) {
  try {
    // Construye la URL para el endpoint de refresco
    const url = `${this.baseApi}/${ENV.API_ROUTES.REFRESH_ACCESS_TOKEN}`;

    // Define los parámetros de la petición POST
    const params = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        token: refreshToken,   // envía el refreshToken al servidor
      }),
    };

    // Hace la petición al servidor
    const response = await fetch(url, params);
    const result = await response.json();

    // Si la respuesta no es 200, lanza un error
    if (response.status !== 200) throw result;

    // Devuelve el nuevo token u objeto recibido
    return result;
  } catch (error) {
    // Si algo falla, lanza el error
    throw error;
  }
}


  setAccessToken(token) {
    localStorage.setItem(ENV.JWT.ACCESS, token);
  }

  getAccessToken() {
    return localStorage.getItem(ENV.JWT.ACCESS);
  }

  setRefreshToken(token) {
    localStorage.setItem(ENV.JWT.REFRESH, token);
  }

  getRefreshToken() {
    return localStorage.getItem(ENV.JWT.REFRESH);
  }

  removeTokens() {
    localStorage.removeItem(ENV.JWT.ACCESS);
    localStorage.removeItem(ENV.JWT.REFRESH);
  }

  

}