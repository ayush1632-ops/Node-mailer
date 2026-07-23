import nodemailer from 'nodemailer'
import path from 'path'
import express from 'express'
const app = express()
const port = 3000



app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

 




const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,   // only for gmail
    secure: false,  //true if you have a ssl certificate
    auth: {
        user: 'ayushyadav9974@gmail.com',
        pass: 'hapdhlnnilvukymg'
    }
})

app.post('/send-email', (req, res) => {
    const { to, subject, text } = req.body

    try {
        const info = transporter.sendMail({
            from: '"ay-email" <ayushyadav9974@gmail.com>',
            to: to,
            subject: subject,
            text: text,

            // attachments : [
            //     {
            //         filename: 'data.pdf',
            //         path: path.join(__dirname, 'files', 'data.pdf')
            //     },
            //     {
            //         // if want to attach another file
            //     }

            // ]
            
            //html : '<b> hello</b>'
        })
        res.json({ message: 'Email Send Succesfully', info })

    } catch (error) {
        res.status(500).json({ message: "faiold to send email", error })

    }
})





app.get('/', (req, res) => {
    res.render('nmail');
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
