const mongoose = require('mongoose')

async function ConnectDBHandler () {
  const isConnected = mongoose.connection.readyState === 1

  if (isConnected) {
    return console.log('Already connected to the database')
  }

  const mongoDB = () => {
    const mongoDBURL =
      process.env.NODE_ENV === 'production'
        ? process.env.NEXT_PUBLIC_MongoDBURL_Domain
        : process.env.NEXT_PUBLIC_MongoDBURL
    return mongoDBURL
  }

  let cached = global.mongoose

  if (!cached) {
    cached = global.mongoose = { conn: null, promise: null }
  }

  try {
    if (cached.conn) {
      return cached.conn
    }

    if (!cached.promise) {
      const opts = {
        family: 4
      }

      cached.promise = mongoose.connect(mongoDB(), opts).then(mongoose => {
        console.log('Connected to the database')
        return mongoose
      })
    }
    cached.conn = await cached.promise
    return cached.conn
  } catch (err) {
    console.error('Error connecting to the database:', err.message)
  }
}

module.exports = { ConnectDBHandler }
