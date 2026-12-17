/* About page: skills as scattered stickers. Edit the list freely. */
(function () {
  var skills = [
    // design
    "UX/UI design", "end-to-end product design", "interaction design", "design systems", "prototyping",
    "user flows", "information architecture", "accessibility", "usability testing", "design research",
    "Figma", "Adobe Creative Suite",
    // building
    "JavaScript", "TypeScript", "HTML & CSS", "Python", "C#", "Java", "Unity", "android development",
    "virtual reality", "AI",
    // hardware
    "robotics", "Raspberry Pi & ESP32", "computer vision", "3D printing & laser cutting", "Fusion 360",
    "leadership", "+ more"];
  var colors = ["var(--card)", "var(--denim-lt)", "var(--card)", "var(--tan)", "var(--card)", "var(--paper-dk)"];
  document.getElementById("skills").innerHTML = skills.map(function (s, i) {
    var r = ((i * 37) % 9) - 4;
    return '<span class="sticker sketch" style="--r:' + r + 'deg;background:' + colors[i % colors.length] + '">' + s + "</span>";
  }).join("");
})();
