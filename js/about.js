/* About page: skills as scattered stickers. Edit the list freely. */
(function () {
  var skills = ["UX/UI design", "product design", "interaction design", "design systems", "wireframing", "design research",
    "user testing", "Figma", "Adobe Creative Cloud", "HTML & CSS", "JavaScript", "Python", "Java", "virtual reality",
    "virtual world development", "AI", "leadership", "+ more"];
  var colors = ["var(--card)", "var(--denim-lt)", "var(--card)", "var(--tan)", "var(--card)", "var(--paper-dk)"];
  document.getElementById("skills").innerHTML = skills.map(function (s, i) {
    var r = ((i * 37) % 9) - 4;
    return '<span class="sticker sketch" style="--r:' + r + 'deg;background:' + colors[i % colors.length] + '">' + s + "</span>";
  }).join("");
})();
