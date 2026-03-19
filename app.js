const {MongoClient , ObjectId} =require("mongodb")

const url ="mongodb://localhost:27017"
const client = new MongoClient(url)
const dbName ="task-1"

async function insertPerson() {

    try{
       await client.connect()
        const db = client.db(dbName)
        const users = db.collection("users")
        const result = await users.insertOne({
            name:"ahmed",
            age:35,
            city:"cairo"
        })
        console.log("you inserted documentId is : ",result.insertedId)
         const result2 = await users.insertOne({
            name:"ahmed",
            age:35,
            city:"cairo"
        })
        console.log("your inserted documentId is : ",result2.insertedId)


        await insertmany(users)
        await findall(users)
        await findlimit(users)
        await findperson(users,"69ac9d65b7dad3c84ec2d5e0")
        await countdoc(users)
        await updateone(users,"69ac9d65b7dad3c84ec2d5e0")
        await updateAll(users)
        await deleteone(users,"69b5c7c157f8c7da82f62673")
        await deletemany(users)

    }
    catch(error){
        console.log(error)
    }
    
}


async function isertmany(users) {
    const result= await users.insertMany([

{
            name:"ahmed",
            age:29,
            city:"giza"
        },
        {
            name:"ali",
            age:30,
            city:"Alex"
        },
        {
            name:"anwar",
            age:15,
            city:"mattroh"
        },
        {
            name:"asmaa",
            age:27,
            city:"cairo"
        },
        {
            name:"ameer",
            age:28,
            city:"Asyut"
        },
        {
            name:"ashrakat",
            age:29,
            city:"cairo"
        },
        {
            name:"nasser",
            age:27,
            city:"cairo"
        },
        {
            name:"nour",
            age:27,
            city:"minia"
        },
        {
            name:"nora",
            age:27,
            city:"cairo"
        },
        {
            name:"aser",
            age:27,
            city:"cairo"
        }

    ])
    console.log("you inserted ",result.insertedCount," person")
    
}

async function findall(users) {
    const data = await users.find({age:27}).toArray()
    console.log("the result of findall is : ",data)
    
}

async function findlimit(users) {
    const data = await users.find({age:27}).limit(3).toArray()
    console.log("the result of findlimit is : ",data)
    
}
async function findperson(users,id) {
    const data = await users.find({_id: new ObjectId(id)})
    if(data){
    console.log("the person is  : ",data)}
    else{console.log("can't find the person")}
    
}

async function countdoc(users) {
    const count = await users.countDocuments({age:27})
    console.log ("num of persons with age 27 : ",count)
}

async function updateone(users,id) {
    const result = await users.updateOne({_id:new ObjectId(id)},
{ $set:{name:moataz} , $inc:{age:10} })
console.log("num of modified :",result.modifiedCount)
    
}

async function updateAll(users) {
    const result = await users.updateMany({},
{ $inc:{age:5} })
console.log("num of modified :",result.modifiedCount)
    
}

async function deleteone(users,id) {
    const result = await users.deleteOne({_id:new ObjectId(id)})
console.log("num of deleted :",result.deletedCount)
    
}

async function deletemany(users) {
    const result = await users.deleteMany({age:29})
console.log("num of deleted :",result.deletedCount)
    
}