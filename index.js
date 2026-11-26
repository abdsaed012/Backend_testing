import express from 'express';
import helmet from 'helmet';
import 'dotenv/config';
import cors from 'cors';
import morgan from 'morgan';
import mongoose from 'mongoose';
import usersRoute from './routes/users.js';
import postsRoute from './routes/posts.js';
import authRoute from './routes/auth.js'
import adminRoute from './routes/admin.js'
import uploadRoute from './routes/upload.js'
import tasksRoute from './routes/tasks.js'
import { logger } from './middlewares/logger.js';
import { notFound } from './middlewares/notfound.js';
import { errorHandler } from './middlewares/errorHandler.js';

// import createRoute from './routes/users.js';
const port = process.env.PORT || 5174;


const app = express();
app.use(logger)

import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './utils/swagger.js';
import { limiter } from './middlewares/reteLimiter.js';

app.use(helmet());
app.use(express.json());
app.use(cors({
    origin: ['http://localhost:3000']
}));
app.use(limiter)

if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
// Routes
app.use('/users', usersRoute);
app.use('/posts', postsRoute);
app.use('/auth',authRoute)
app.use('/admin' ,adminRoute)
app.use('/upload',uploadRoute)
app.use('/tasks',tasksRoute)
app.use(notFound)
app.use(errorHandler)
// app.use('/create', createRoute);



// connecting to mongo db
const MongoDbUrl = process.env.MONGO_URI;
mongoose.connect(process.env.NODE_ENV=="development" ? MongoDbUrl : process.env.MONGO_URI_pro)
    .then(() => console.log('Connected Successfully'))
    .catch((err) => console.log(`Error ${err} occurred`));

app.listen(port, (err) => {
    if (err) {
        console.error('Failed to start:', err.message);
        return;
    }
    console.log(`Server is running on http://localhost:${port}`);
});