

import axios from   "axios";

const AUTH_BASE_URL = "http://localhost:8080/api/auth"
export const loginUser = (user)=> axios.post(AUTH_BASE_URL+"/login",user)
export const registeruser = (user) => axios.post(AUTH_BASE_URL+"/register",user)
export function isUserLogin(){
   const user =  sessionStorage.getItem("user")
   if(user==null){
    return false;
   }else{
    return true
   }
}

export const getUsername = ()=>{
    const username = sessionStorage.getItem("user")
    return username
}

export function saveUserName(username){
    sessionStorage.setItem("user",username)
}
export const saveToken = (token)=>{
    console.log(token)
    sessionStorage.setItem("token",token)
}

export const getToken = ()=>{return sessionStorage.getItem("token")}