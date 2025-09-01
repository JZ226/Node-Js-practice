const express = require('express')
const app = express()
const {people} = require('./data')

app.use(express.static('./method_post'))  
app.use(express.json());  // <--- Add this
app.use(express.urlencoded({ extended: false })); // <--- Add this too if using normal forms

app.get('/api/people',(req,res)=>{
    res.status(200).json({ success : true , data: people})
})

app.post('/api/postman/people',(req,res)=>{
     const {name} = req.body
     if(!name){
              return res.status(400).json({success:false, message:'Please provide name value'})
     }
     res.status(201).send({ success:true, data:[...people,name]})
})
 
app.put('/api/postman/:id',(req,res)=>{
    // console.log(req)
    // console.log(req.params)
    const {id} = req.params
    const {name} = req.body
    const person = people.find((person)=> person.id === Number(id))
    if(!person){
        return res.status(404).send('Person with this id does not Exsit')
    }
     const newPeople = people.map((person)=>{
        if(person.id===Number(id)){
            person.name = name
        }
        return person
     })
     res.status(200).json({success:true, data:newPeople})
})

app.delete('/api/postman/:id',(req,res)=>{
    // console.log(req)
    // console.log(req.params)
    const {id} = req.params
    const person = people.find((person)=> person.id === Number(id))
    if(!person){
        return res.status(404).send('Person with this id does not Exsit')
    }
    const newPeople = people.filter((person)=> person.id !== Number(id))
    return res.status(200).json({success:true, data:newPeople})
})


app.post('/login',(req,res)=>{
   console.log(req.body)
   const {name} = req.body
   if(name){
   return res.status(200).json({ success: true, message: `Welcome ${name}` });
   }
   res.status(400).json({ success: false, message: 'Please enter your info correctly' });
})

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});