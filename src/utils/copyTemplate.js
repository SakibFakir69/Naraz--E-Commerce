export const copyButton = async (template) => {
  if (!template) return;

  const text = `
📌 ${template.title}

📝 ${template.body}

${template.button_name ? `🔘 ${template.button_name}\n🔗 ${template.button_link}` : ""}

${template.media ? `📎 Media:\n${template.media}` : ""}

${template.footer ? `— ${template.footer}` : ""}
`.trim();

  await navigator.clipboard.writeText(text);
};
