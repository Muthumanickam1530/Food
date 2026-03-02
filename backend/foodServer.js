const express = require("express")
const cors = require("cors")
const dns=require("dns")
const port = 5030;
const app = express()

app.use(cors())
app.use(express.json())

dns.setServers(["1.1.1.1","4.4.8.8"])

//mongodb code
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const uri = "mongodb+srv://suryarathinam975_db_user:pureruchi@cluster0.7clbmzw.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7) 
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    const productcoillection = client.db("pureruchi").collection("product")

    app.post("/productupload", async (req, res) => {
      const data = req.body;
      const result = await productcoillection.insertOne(data)
      res.send(result)
    }
    )



    app.post("/productuplodaed", async (req, res) => {
      const adata = req.body;
      const result = await productcoillection.insertOne(adata)
      res.send(result)
    })


    app.get("/getproduct", async (req, res) => {
      const data = await productcoillection.find()
      const result = await data.toArray()
      res.send(result)
    })


    app.get("/getproducts/:id", async (req, res) => {
      const id = await req.params.id;
      const obid = { _id: new ObjectId(id) }
      const result = await productcoillection.findOne(obid)
      res.send(result)
    })


    app.delete("/delproduct/:id", async (req, res) => {
      const id = await req.params.id;
      const obid = { _id: new ObjectId(id) }
      const result = await productcoillection.deleteOne(obid)
      res.send(result)
    })


    app.patch("/editbook/:id", async (req, res) => {
      const id = await req.params.id;
      const obid = { _id: new ObjectId(id) }
      const data = req.body
      const editdata = { $set: { ...data } }
      const options = { upsert: true }
      const result = await productcoillection.updateOne(obid, editdata, options)
      res.send(result)
    })


    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.listen(port, () => {
  console.log("Runing on port", port)
})


