
import express, { Request, Response } from "express";

import config from "./config";
import initDb, { pool } from "./config/db";
import { userRouter } from "./modules/user/user.route";
import { vehiclesRouter } from "./modules/vehicles/vehicles.route";
import { bookingRouter } from "./modules/bookings/bookings.route";

import cron from "node-cron";
import { authRoutes } from "./modules/auth/auth.route";

const app = express()
const port = config.port


//db 
initDb()



//* parser (middlewar)
app.use(express.json());
app.use(express.urlencoded()); //* for from data


//

app.get('/', (req: Request, res: Response) => {
  res.send('Hello from server')
})


app.use('/api/v1/users',userRouter);


app.use('/api/v1/vehicles',vehiclesRouter)

app.use('/api/v1/bookings',bookingRouter)

app.use('/api/v1/auth',authRoutes)




//* 404 routes

app.use((req: Request, res: Response) => {
  res.status(404).json({
     succes: false,
     message: "route not found",
     path : req.path,
  })
})


// * automatically marks bookings as "returned" when rent_end_date has passed

cron.schedule("0 0 * * *", async () => {
  console.log("Checking expired bookings...->");

  try {
    await pool.query(`
      UPDATE bookings
      SET status='returned', updated_at=NOW()
      WHERE status='active'
      AND rent_end_date < CURRENT_DATE;
    `);

    console.log("Expired bookings updated");
  } catch (error) {
    console.error("Cron job error:", error);
  }
});




app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
