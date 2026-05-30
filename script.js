function generateSEO(){

  let input = document.getElementById("input").value;

  document.getElementById("output").innerHTML =
  `
    <h3>Generated SEO</h3>
    <p>Title: ${input} Pinterest Template</p>
    <p>Description: Professional SEO description for ${input}</p>
  `;
}