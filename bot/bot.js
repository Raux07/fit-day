const USER_ID = '1165042127';
const BOT_TOKEN = '8410473401:AAExAIo5rrLnLhz7J1vSrziSTWX1u4dCRL4';
let TME_URL = `https://api.telegram.org/bot<TOKEN>/sendMessage?chat_id=<USER_ID>&text=<MSG>`;



export function sendMessage(msg) {

    let url = TME_URL.replace('<TOKEN>', BOT_TOKEN).replace('<USER_ID>', USER_ID).replace('<MSG>', msg);

fetch(url)
    .then(res => res.json)
    .then(data => console.log(data))
    .catch(err => console.log(err));
}