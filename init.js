<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Student Applications</title>
    <!-- Bootstrap CSS -->
    <link
      href="https://stackpath.bootstrapcdn.com/bootstrap/4.5.0/css/bootstrap.min.css"
      rel="stylesheet"
    />
    <style>
      body {
        padding: 20px;
      }
      .table th,
      .table td {
        border: 1px solid #dee2e6;
        padding: 0.75rem;
        text-align: left;
      }
      .table th {
        background-color: #f2f2f2;
      }
      .btn-custom {
        background-color: #4caf50;
        color: white;
        border: none;
        cursor: pointer;
      }
      .btn-custom:hover {
        background-color: #45a049;
      }
      .card {
        margin-top: 20px;
      }
    </style>
  </head>
  <body>
    <div class="container">
      <div class="row">
        <div class="col-12">
          <h2 class="mt-4">Student Applications</h2>
          <div class="card">
            <div class="card-body">
              <div class="form-group">
                

              <div class="table-responsive">
                <table class="table table-bordered table-hover">
                  <thead class="thead-light">
                    <tr>
                      
                      <th>Application Status</th>
                      <th>Full Name</th>
                      <th>Email</th>
                      <th>Branch</th>
                      <th>College Name</th>
                      <th>View Application</th>
                      <th>Accept</th>
                      <th>Delete</th>
                    </tr>
                  </thead>
                  <tbody>
                    <% studentList.forEach(student => { %>
                    <tr>
                      
                      <td><%= student.applicationStatus %></td>
                      <td><%= student.fullname %></td>
                      <td><%= student.email %></td>
                      <td><%= student.branch %></td>
                      <td><%= student.collegeName %></td>
                      <td>
                        <a
                          href="../student/<%= student.email %>"
                          class="btn btn-custom btn-sm"
                          >View Application</a
                        >
                      </td>
                      <td>
                        <a
                          href="./accept/<%= student.email %>/<%=teacherEmail%>"
                          class="btn btn-custom btn-sm"
                          >Accept</a
                        >
                      </td>
                      <td>
                        <a
                          href="./delete/<%= student.email %>/<%=teacherEmail%>"
                          class="btn btn-custom btn-sm"
                          ><i class="fas fa-trash-alt"></i>Delete</a
                        >
                      </td>
                    </tr>
                    <% }) %>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Bootstrap JS and dependencies -->
    <script src="https://stackpath.bootstrapcdn.com/bootstrap/4.5.0/js/bootstrap.min.js"></script>
    <script src="https://kit.fontawesome.com/a076d05399.js"></script>
  </body>
</html>
