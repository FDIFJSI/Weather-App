import express from "express"
import morgan from "morgan"
let app = express()
app.use(morgan('dev'))
app.use(express.urlencoded({extended:true}))
async function homepage(request, response) {
    if (request.method == "POST") {
        console.log("someone sent a message")
        //todo:get the weather
        console.log(request.body)
        let fulllink = "https://api.weatherapi.com/v1/current.json?key=bd26d67b26574a89812133340252502&q="+request.body.City
        let weatherresponse=await fetch(fulllink) 
        let weatherjson = await weatherresponse.json()
        return response.send(`
            <head>

</head>

<body>
    <div id="toppart">
        <h1>${weatherjson['location']['name']}</h1>
        <section>
            <h1>${ weatherjson['current']['temp_c'] }<sup>oC</sup></h1>
            <p>${weatherjson['current']['condition']['text']}</p>
        </section>
    </div>
    <!--card-->
    <div id="allcards">
        <div id="card">
            <p>Humidity</p>
            <h2>${weatherjson['current']['humidity']}</h2>
        </div>
        <div id="card">
            <p>Wind</p>
            <h2>${weatherjson ['current']['wind_kph']}</h2>
        </div>
        <div id="card">
            <p>Cloud Cover</p>
            <h2>${ weatherjson ['current']['cloud']}</h2>
        </div>
    </div>
</body>
<style>
    * {
        box-sizing: border-box;
    }

    body {
        margin: 0;
        min-height: 100vh;
        padding: 60px 20px;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        color: white;
        background: linear-gradient(160deg, #e53935 0%, #b71c1c 55%, #7f0f0f 100%);
        background-attachment: fixed;
    }

    #toppart {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 4px;
        margin-bottom: 50px;
    }

    #toppart > h1 {
        margin: 0;
        font-size: 32px;
        font-weight: 500;
        letter-spacing: 0.5px;
    }

    #toppart section {
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    #toppart section h1 {
        margin: 0;
        font-size: 110px;
        font-weight: 200;
        line-height: 1.1;
    }

    #toppart sup {
        font-size: 34px;
        font-weight: 300;
        vertical-align: top;
        position: relative;
        top: 12px;
        margin-left: 4px;
    }

    #toppart section p {
        margin: 0;
        font-size: 20px;
        font-weight: 400;
        opacity: 0.9;
    }

    #allcards {
        display: flex;
        gap: 16px;
        justify-content: center;
        flex-wrap: wrap;
        max-width: 560px;
        margin: 0 auto;
    }

    #card {
        flex: 1 1 150px;
        min-width: 140px;
        padding: 20px;
        background: rgba(255, 255, 255, 0.14);
        border: 1px solid rgba(255, 255, 255, 0.25);
        border-radius: 18px;
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
    }

    #card p {
        margin: 0 0 10px;
        font-size: 12px;
        font-weight: 500;
        letter-spacing: 1.5px;
        text-transform: uppercase;
        opacity: 0.8;
    }

    #card h2 {
        margin: 0;
        font-size: 32px;
        font-weight: 300;
    }
</style>
            `)
    }
    else if (request.method=="GET") {
        console.log("someone visited the page")
    }

    return response.send(`
       <head>

</head>
<body>
<div>
    <h1>MY WEATHER APP</h1>
        <form method = "post">
            <input name='City'>
            <br>
            <button>Check Weather</button>
            </form>
            </div>
</body>
<style>
    * {
        box-sizing: border-box;
    }

    body{
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 100vh;
        margin: 0;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        background: linear-gradient(160deg, #e53935 0%, #b71c1c 55%, #7f0f0f 100%);
    }

    div{
        width: 400px;
        height: 400px;
        color: white;
        background: rgba(255, 255, 255, 0.14);
        border: 1px solid rgba(255, 255, 255, 0.25);
        border-radius: 28px;
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        box-shadow: 0 16px 40px rgba(0, 0, 0, 0.25);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
    }

    h1{
        margin: 0 0 30px;
        font-size: 22px;
        font-weight: 600;
        letter-spacing: 3px;
        text-align: center;
    }

    input{
        width: 260px;
        height: 48px;
        padding: 0 18px;
        font-family: inherit;
        font-size: 16px;
        color: #222;
        background: white;
        border: none;
        border-radius: 12px;
        outline: none;
    }

    input:focus{
        box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.45);
    }

    button{
        width: 260px;
        height: 46px;
        margin-top: 16px;
        font-family: inherit;
        font-size: 15px;
        font-weight: 600;
        color: #b71c1c;
        background: white;
        border: none;
        border-radius: 12px;
        cursor: pointer;
        transition: background 0.15s;
    }

    button:hover{
        background: #ffe9e9;
    }
</style> 
        `)
}


//attach link
app.get("/homepage", homepage)
app.post("/homepage", homepage)
//run our app
let port=process.env.PORT || 3000
app.listen(port,"0.0.0.0")