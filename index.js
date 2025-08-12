import express from "express"
import {exec} from "child_process"


const app = express()


app.listen(3000,()=>{
    console.log("App is listening on PORT : ",3000)
})

app.get('/start', (req,res)=>{

    const browser = req.query.browser
    const url = req.query.url

    if(!browser || !url){
        return res.statusCode(400).json({message:"Invalid Inputs"})
    }


    exec(`open -a "${browser}" -u "${url}"`,(err, stdout, stderr) => {
        if (err) {
            console.error(err);
            return;
        }
        console.log(stdout);
    })


    console.log(browser)
    console.log(url)

})

app.get('/stop', (req,res)=>{

    const browser = req.query.browser

    if(!browser){
        return res.statusCode(400).json({message:"Invalid Inputs"})
    }


    exec(`osascript -e 'tell application "${browser}" to quit'`,(err, stdout, stderr) => {
        if (err) {
            console.error(err);
            return;
        }
        console.log(stdout);
    })


    console.log(browser)


})

app.get('/geturl', (req,res)=>{b

    const browser = req.query.browser

    if(!browser){
        return res.statusCode(400).json({message:"Invalid Inputs"})
    }

    exec(`osascript -e 'tell application "${browser}" to return URL of current tab of front window'`,(err, stdout, stderr) => {
        if (err) {
            console.error(err);
            return;
        }
        res.send(stdout)
    })

})