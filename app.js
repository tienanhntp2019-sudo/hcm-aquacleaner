// Cập nhật tên, vai trò và đường dẫn video tại đây.
const project = {
  demoVideo: "", // Ví dụ: "assets/demo.mp4"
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
