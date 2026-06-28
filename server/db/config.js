import mongoose from 'mongoose';

mongoose.connect(
    process.env.DB_CONNECTION_URL
    )
    .then((data) => {
        console.log("Database connnected");
    })
    .catch((err) => {
        console.log(err);
    })

export default mongoose;