<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Mentors List</title>
    <!-- Bootstrap CSS -->
    <link
      href="https://maxcdn.bootstrapcdn.com/bootstrap/4.5.2/css/bootstrap.min.css"
      rel="stylesheet"
    />
  </head>
  <body>
    <div class="container mt-5">
      <h1 class="text-center mb-4">Mentors List</h1>
      <table class="table table-striped table-bordered">
        <thead class="thead-dark">
          <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Email</th>
            <th>Mobile No</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <% mentors.forEach(function(mentor) { %>
          <tr>
            <td><%= mentor.name %></td>
            <td><%= mentor.dept %></td>
            <td><%= mentor.email %></td>
            <td><%= mentor.mobileNo %></td>
            <td>
              <form
                action="/mentor/delete?_method=DELETE"
                method="POST"
                class="delete-form"
              >
                <input
                  type="hidden"
                  name="mentorEmail"
                  value="<%= mentor.email %>"
                  required
                />
                <button type="submit" class="btn btn-danger btn-sm">
                  <i class="fas fa-trash-alt"></i> Delete
                </button>
              </form>
            </td>
          </tr>
          <% }); %>
        </tbody>
      </table>
      <h2 class="text-center mt-5 mb-4">Add New Mentor</h2>
      <form
        action="/mentor/new"
        method="POST"
        class="needs-validation"
        novalidate
      >
        <div class="form-group">
          <label for="name">Name:</label>
          <input
            type="text"
            class="form-control"
            id="name"
            name="name"
            required
          />
          <div class="invalid-feedback">Please enter the mentor's name.</div>
        </div>
        <div class="form-group">
          <label for="dept">Department:</label>
          <input
            type="text"
            class="form-control"
            id="dept"
            name="dept"
            required
          />
          <div class="invalid-feedback">Please enter the department.</div>
        </div>
        <div class="form-group">
          <label for="email">Email:</label>
          <input
            type="email"
            class="form-control"
            id="email"
            name="email"
            required
          />
          <div class="invalid-feedback">
            Please enter a valid email address.
          </div>
        </div>
        <div class="form-group">
          <label for="mobileNo">Mobile No:</label>
          <input
            type="tel"
            class="form-control"
            id="mobileNo"
            name="mobileNo"
            required
          />
          <div class="invalid-feedback">
            Please enter a valid mobile number.
          </div>
        </div>
        <button type="submit" class="btn btn-primary">Add New</button>
      </form>
    </div>
    <!-- Bootstrap JS and dependencies -->
    <script src="https://code.jquery.com/jquery-3.5.1.slim.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/@popperjs/core@2.9.2/dist/umd/popper.min.js"></script>
    <script src="https://maxcdn.bootstrapcdn.com/bootstrap/4.5.2/js/bootstrap.min.js"></script>
    <!-- Font Awesome -->
    <script src="https://kit.fontawesome.com/a076d05399.js"></script>
  </body>
</html>
