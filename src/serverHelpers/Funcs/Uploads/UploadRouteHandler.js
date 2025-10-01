export default async FileName => {
  const currentYear = new Date().getFullYear()
  const currentMonth = new Date().getMonth() + 1
  const TimeStamp = new Date().getTime()
  const Name = FileName.replace(/\s/g, '');


  const FinalName = `./public/uploads/${currentYear}/${currentMonth}/${TimeStamp}-${Name}`

  return FinalName
}
