import('faux-esm-cjs').then((ns) => {
  console.log(ns)
  document.querySelector('#out').textContent = JSON.stringify(ns, null, 2)
})
