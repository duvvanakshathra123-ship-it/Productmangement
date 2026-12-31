require("dotenv").config({ path: require("path").join(__dirname, ".env") });

const connectDB = require("./config/db");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

async function createUser(username, email, password, role) {
    const exists = await User.findOne({ email });

    if (!exists) {
        await User.create({
            username,
            email,
            password: await bcrypt.hash(password, 12),
            role
        });

        console.log(`${role} created`);
    } else {
        console.log(`${role} already exists`);
    }
}

(async () => {

    await connectDB();

    await createUser(
        "Admin",
        process.env.ADMIN_EMAIL.toLowerCase(),
        process.env.ADMIN_PASSWORD,
        "admin"
    );

    await createUser(
        "Manager",
        process.env.MANAGER_EMAIL.toLowerCase(),
        process.env.MANAGER_PASSWORD,
        "manager"
    );

    await createUser(
        "Staff",
        process.env.STAFF_EMAIL.toLowerCase(),
        process.env.STAFF_PASSWORD,
        "staff"
    );

    await mongoose.disconnect();

})();