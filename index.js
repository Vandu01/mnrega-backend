const express=require('express');
const cors=require('cors');
const app=express();
const homeRoutes=require('./src/home/routes');
const budgetRoutes = require('./src/financial/routes')

app.use(cors());
app.use(express.json());
app.use('/api',homeRoutes);
app.use('/api',budgetRoutes)


port=5000;
app.listen(port,()=>{
    console.log(`listening on ${port}`);
})