const express=require('express');
const morgan=require('morgan');
const mongoose=require('mongoose');
const app=express();

app.set('view engine', 'ejs');



app.use(morgan('dev'));
app.use(express.urlencoded({extended:true}));
app.use(express.json());
const pollController=require('./pollController')


app.set('views', __dirname + '/views');
app.get('/create', pollController.createPollGetController)
app.post('/create', pollController.createPollPostController)
app.get('/polls/:id', pollController.viewPollGetController)
app.post('/polls/:id', pollController.viewPollPostController)
app.get('/polls', pollController.getPolls)


//server connection
mongoose.connect('mongodb://127.0.0.1:27017/express-cc')
    .then(()=>{
        app.listen(8000,()=>{
            console.log('Server is ready on the port 8000');
        })
    })
    .catch(e =>{
        console.log(e);
    })
