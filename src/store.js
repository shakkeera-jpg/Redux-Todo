import { configureStore } from "@reduxjs/toolkit";
import todoreducer from "./todSlice"

const store=configureStore({
    reducer:{
        todos:todoreducer
    }
})

export default store