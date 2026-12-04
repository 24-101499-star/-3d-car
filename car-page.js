
(function () {
    var viewer = document.querySelector('.h-d model-viewer');
    if (!viewer) return;
    viewer.setAttribute('disable-pan', '');
    viewer.addEventListener('load', function () {
        var centre = viewer.getBoundingBoxCenter();
        var size = viewer.getDimensions();
        viewer.cameraTarget = centre.x + 'm ' + (centre.y - size.y / 2) + 'm ' + centre.z + 'm';
        viewer.updateComplete.then(function () { viewer.jumpCameraToGoal(); });
    });

    var button = document.querySelector('.ar-btn');
    var message = document.querySelector('.ar-msg');
    if (!button) return;
    button.addEventListener('click', function () {
        if (viewer.canActivateAR) {
            viewer.activateAR();
        } else if (message) {
            message.hidden = false;
        }
    });
})();
