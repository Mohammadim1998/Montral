import axios from 'axios'

export default async function SendSMSByToken ({
  MobileNumber,
  token,
  templateSMS
}) {
  const APIKEY = process.env.NEXT_PUBLIC_KavehNegarAPIKey

  const APIURL = `https://api.kavenegar.com/v1/${APIKEY}/verify/lookup.json?receptor=${MobileNumber}&token=${token}&template=${templateSMS}`

  try {
    const { data } = await axios.post(APIURL)

    return data
  } catch (err) {
    console.log(err)
  }
}
