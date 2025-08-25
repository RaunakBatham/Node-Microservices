import app from "./app";

app.listen("3000", (err: any) => {
  if (err) console.log("ERROR: ", err);
  else console.log("Application running at http://localhost:3000");
});
