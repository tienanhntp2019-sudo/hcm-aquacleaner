// Cập nhật tên, vai trò và đường dẫn video tại đây.
const project = {
  demoVideo: "", // Ví dụ: "demo.mp4"
  members: [
    { name: "Nguyễn Minh Anh", role: "Điều phối và nghiên cứu" },
    { name: "Trần Gia Huy", role: "Thiết kế cơ khí và mô hình 3D" },
    { name: "Lê Phương Linh", role: "Điều khiển và giám sát IoT" },
    { name: "Phạm Hoàng Nam", role: "Truyền thông và trình bày" }
  ]
};

const team = document.querySelector("#team");
for (const member of project.members) {
  const card = document.createElement("article");
  const name = document.createElement("h3");
  const role = document.createElement("p");
  name.textContent = member.name;
  role.textContent = member.role;
  card.append(name, role);
  team.append(card);
}

if (project.demoVideo) {
  const player = document.createElement("video");
  player.src = project.demoVideo;
  player.controls = true;
  player.playsInline = true;
  player.preload = "metadata";
  player.setAttribute("aria-label", "Video trình diễn HCM-AquaCleaner");
  document.querySelector("#demo-player").replaceChildren(player);
}

const robot = document.querySelector("#robot");
const status = document.querySelector("#model-state");
const reset = document.querySelector("#reset");
function onModelLoad() {
  status.hidden = true;
  reset.disabled = false;
}
robot.addEventListener("load", onModelLoad);
if (robot.loaded) onModelLoad();
robot.addEventListener("error", () => {
  status.hidden = false;
  status.textContent = "Không tải được mô hình 3D.";
  reset.disabled = true;
});
reset.addEventListener("click", () => {
  robot.cameraOrbit = "35deg 68deg auto";
  robot.cameraTarget = "auto auto auto";
  robot.fieldOfView = "auto";
  robot.jumpCameraToGoal();
});

const operationSteps = [
  {
    title: "Bám bờ tự động",
    detail: "Cảm biến siêu âm giúp thuyền giữ khoảng cách với bờ kè, nơi rác thường dạt vào.",
    mode: "Cảm biến siêu âm"
  },
  {
    title: "Lái vào góc khuất",
    detail: "Người vận hành dùng ứng dụng hoặc tay cầm để đưa thuyền đến gầm cầu, quan sát qua hình ảnh trực tiếp từ camera.",
    mode: "Điều khiển thủ công · Camera IP68"
  },
  {
    title: "Đưa rác lên băng chuyền",
    detail: "Băng chuyền gai đưa rác nổi lên khỏi mặt nước. Nước dư chảy xuống trong lúc rác được chuyển vào hệ thống xử lý.",
    mode: "Băng chuyền gai nghiêng"
  },
  {
    title: "Cắt, nén và chứa rác",
    detail: "Dao cắt chia nhỏ rác. Bộ nén cơ học giảm thể tích trước khi rác được giữ trong khoang tháo lắp nhanh.",
    mode: "Dao cắt · Bộ nén · Khoang chứa"
  },
  {
    title: "Báo đầy và về trạm",
    detail: "Khi khoang đạt ngưỡng 80–90%, cảm biến báo đầy. Thuyền dự kiến quay về trạm trung chuyển để dỡ rác.",
    mode: "Cảnh báo IoT · Trạm trung chuyển"
  }
];

const workflow = document.querySelector("#workflow");
const stepButtons = [...workflow.querySelectorAll("[data-step]")];
const scene = workflow.querySelector(".canal-scene");
const previous = workflow.querySelector("#step-prev");
const next = workflow.querySelector("#step-next");
let activeStep = 0;

function showOperation(index) {
  const step = operationSteps[index];
  if (!step) return;
  activeStep = index;
  scene.dataset.stage = String(index + 1);
  stepButtons.forEach((button, position) => {
    button.setAttribute("aria-pressed", String(position === index));
  });
  workflow.querySelector("#step-count").textContent = `BƯỚC ${index + 1} / ${operationSteps.length}`;
  workflow.querySelector("#step-title").textContent = step.title;
  workflow.querySelector("#step-detail").textContent = step.detail;
  workflow.querySelector("#step-mode").textContent = step.mode;
  previous.disabled = index === 0;
  next.disabled = index === operationSteps.length - 1;
}

stepButtons.forEach((button, index) => {
  button.addEventListener("click", () => showOperation(index));
});
previous.addEventListener("click", () => showOperation(activeStep - 1));
next.addEventListener("click", () => showOperation(activeStep + 1));

for (const button of document.querySelectorAll(".part-play")) {
  const card = button.closest(".part-card");
  let stopMotion;
  button.addEventListener("click", () => {
    clearTimeout(stopMotion);
    card.classList.remove("is-playing");
    // Force a style update so pressing again restarts the motion.
    void card.offsetWidth;
    card.classList.add("is-playing");
    stopMotion = setTimeout(() => card.classList.remove("is-playing"), 2400);
  });
}
