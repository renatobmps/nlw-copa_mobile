import axios from 'axios';

export const api = axios.create({
  baseURL: 'https://copa-nlw.herokuapp.com' || process.env.BASE_URL || 'http://192.168.15.6:3333'
});
