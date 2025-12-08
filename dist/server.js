"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const config_1 = __importDefault(require("./config"));
const db_1 = __importStar(require("./config/db"));
const user_route_1 = require("./modules/user/user.route");
const vehicles_route_1 = require("./modules/vehicles/vehicles.route");
const bookings_route_1 = require("./modules/bookings/bookings.route");
const node_cron_1 = __importDefault(require("node-cron"));
const auth_route_1 = require("./modules/auth/auth.route");
const app = (0, express_1.default)();
const port = config_1.default.port;
//db 
(0, db_1.default)();
//* parser (middlewar)
app.use(express_1.default.json());
app.use(express_1.default.urlencoded()); //* for from data
//
app.get('/', (req, res) => {
    res.send('Hello from server');
});
app.use('/api/v1/users', user_route_1.userRouter);
app.use('/api/v1/vehicles', vehicles_route_1.vehiclesRouter);
app.use('/api/v1/bookings', bookings_route_1.bookingRouter);
app.use('/api/v1/auth', auth_route_1.authRoutes);
//* 404 routes
app.use((req, res) => {
    res.status(404).json({
        succes: false,
        message: "route not found",
        path: req.path,
    });
});
// * automatically marks bookings as "returned" when rent_end_date has passed
node_cron_1.default.schedule("0 0 * * *", async () => {
    console.log("Checking expired bookings...->");
    try {
        await db_1.pool.query(`
      UPDATE bookings
      SET status='returned', updated_at=NOW()
      WHERE status='active'
      AND rent_end_date < CURRENT_DATE;
    `);
        console.log("Expired bookings updated");
    }
    catch (error) {
        console.error("Cron job error:", error);
    }
});
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});
