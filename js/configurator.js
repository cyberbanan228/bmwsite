let config = JSON.parse(localStorage.getItem("bmwConfig")) || {
  model:"G30",
  color:"Alpine White",
  wheels:"662M"
};

function save(){
  localStorage.setItem("bmwConfig",JSON.stringify(config));
}

document.querySelectorAll("[data-color]").forEach(b=>{
  b.onclick=()=>{config.color=b.dataset.color;save();}
});
