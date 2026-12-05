// [ 1 ] GET API
app.get("/", (req, resp) => {
  conn.query("SELECT * FROM student", (err, result) => {
    if (err) {
      resp.send(err);
    } else {
      resp.send(result);
    }
  });
});


// [ 2 ] POST API
// Method 1
app.post("/", (req, resp) => {
  conn.query(
    "INSERT INTO student (name, email, contact) VALUES (?, ?, ?)",
    [req.body.name, req.body.email, req.body.contact],
    (err, result, fields) => {
      if (err) {
        resp.send(err);
      } else {
        resp.send(result);
      }
    }
  );
});

// Method 2
app.post("/add", (req, resp) => {
  conn.query("INSERT INTO student SET ?", req.body, (err, result, fields) => {
    if (err) {
      resp.send(err);
    } else {
      resp.send(result);
    }
  });
});

// [ 3 ] DELETE API
app.delete("/:student_id", (req, resp) => {
  let student_id = req.params.student_id;
  conn.query(
    "DELETE FROM student WHERE student_id = ?",
    [student_id],
    (err, result, fields) => {
      if (err) {
        resp.send(err);
      } else {
        resp.send(result);
      }
    }
  );
});

// [ 4 ] UPDATE API

app.put("/:student_id", (req, resp) => {
  let student_id = req.params.student_id;
  conn.query(
    "UPDATE student SET name = ?, email = ?, contact = ? WHERE student_id = ?",
    [req.body.name, req.body.email, req.body.contact, student_id],
    (err, result, fields) => {
      if (err) {
        resp.send(err);
      } else {
        resp.send(result);
      }
    }
  );
});

// this all api are only for syntax 
