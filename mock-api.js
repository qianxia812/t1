const replacements = {
  rxrq: "2026年09月01日",
  byrq: "2030年06月30日",
  xjzt: "在籍（注册学籍）",
  xz: "4年",
  yxmc: "浙江大学"
};

let body = $response.body;

if (typeof body !== "string") {
  $done({});
} else {
  Object.entries(replacements).forEach(([key, value]) => {
    const pattern = new RegExp(
      `("${key}"\\s*:\\s*")[^"]*(")`,
      "g"
    );

    body = body.replace(pattern, (_, prefix, suffix) => {
      return prefix + value + suffix;
    });
  });

  $done({ body });
}
