function Dropdown({ type, open }) {
  return (
    <ul
      className="dropdown-list"
      style={{
        display: open ? "block" : "none",
      }}
    >
      {type === "features" ? (
        <>
          <li className="dropdown-link">
            <a href="#" aria-label="todo-list">
              <img
                src="/assets/images/icon-todo.svg"
                alt="Todo List"
              />
              Todo List
            </a>
          </li>

          <li className="dropdown-link">
            <a href="#" aria-label="calendar">
              <img
                src="/assets/images/icon-calendar.svg"
                alt="Calendar"
              />
              Calendar
            </a>
          </li>

          <li className="dropdown-link">
            <a href="#" aria-label="reminders">
              <img
                src="/assets/images/icon-reminders.svg"
                alt="Reminders"
              />
              Reminders
            </a>
          </li>

          <li className="dropdown-link">
            <a href="#" aria-label="planning">
              <img
                src="/assets/images/icon-planning.svg"
                alt="Planning"
              />
              Planning
            </a>
          </li>
        </>
      ) : (
        <>
          <li className="dropdown-link">
            <a href="#" aria-label="history">
              History
            </a>
          </li>

          <li className="dropdown-link">
            <a href="#" aria-label="our-team">
              Our Team
            </a>
          </li>

          <li className="dropdown-link">
            <a href="#" aria-label="blog">
              Blog
            </a>
          </li>
        </>
      )}
    </ul>
  );
}

export default Dropdown;