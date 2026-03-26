const input = document.createElement("input");

function getChildByTag(tag, root) {
  let element = root.getElementsByTagName(tag);
  if (element.length > 0) return element[0];
  console.warn("failed to get tag '" + tag + "' from root '" + root.id + "' !");
  return undefined;
}

function getChildByClass(cls, root) {
  let element = root.getElementsByClassName(cls);
  if (element.length > 0) return element[0];
  console.warn(
    "failed to get class '" + cls + "' from root '" + root.id + "' !",
  );
  return undefined;
}

function filter() {
  let ladderView = getChildByClass("ladderView", document);
  if (ladderView) {
    let table = getChildByTag("table", ladderView);
    if (table) {
      let tbody = getChildByTag("tbody", table);
      if (tbody) {
        for (let i = 0; i < tbody.children.length; i++) {
          let e = tbody.children[i];

          if (input.checked && e.classList.contains("dead")) {
            e.style.display = "none";
          } else {
            e.style.display = "table-row";
          }
        }
      }
    } else {
      console.warn("could not find ladder table elements!");
    }
  } else {
    console.warn("could not find ladder view elements!");
  }
}

function onFilterDead(event) {
  filter();
}

window.addEventListener("load", (event) => {
  setTimeout(function () {
    let content = getChildByClass("content", document);
    let controls = getChildByClass("controls", content);

    if (controls) {
      let label = document.createElement("label");
      label.setAttribute("for", "filterDead");
      label.innerText = "Hide dead:";
      input.setAttribute("id", "filterDead");
      input.setAttribute("type", "checkbox");

      controls.insertBefore(label, controls.children[6]);
      controls.insertBefore(input, controls.children[7]);
      input.addEventListener("change", onFilterDead);

      let ladderView = getChildByClass("ladderView", document);
      if (ladderView) {
        let table = getChildByTag("table", ladderView);
        if (table) {
          let tbody = getChildByTag("tbody", table);
          var config = { attributes: true, childList: true };
          var callback = function (mutationsList) {
            for (var mutation of mutationsList) {
              if (mutation.type == "childList") {
                console.log("A child node has been added or removed.");
                setTimeout(filter, 0);
              } else if (mutation.type == "attributes") {
                console.log(
                  "The " + mutation.attributeName + " attribute was modified.",
                );
              }
            }
          };

          var observer = new MutationObserver(callback);
          observer.observe(tbody, config);
        }
      }
    }
  }, 250);
});
function onError(error) {
  console.log(`Error: ${error}`);
}
