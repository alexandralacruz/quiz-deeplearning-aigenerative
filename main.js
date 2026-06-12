import { initStudent } from "./student.js";
import { initTeacher } from "./teacher.js";
const params = new URLSearchParams(window.location.search);
const mode = params.get("mode");
if (mode === "teacher") {
    initTeacher();
}
else {
    initStudent();
}
