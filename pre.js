Module.preRun = Module.preRun || [];
Module.preRun.push(function () {
    const dir = "/config";
    if (!FS.analyzePath(dir).exists) {
        FS.mkdirTree(dir);
    }

    FS.mount(IDBFS, {}, dir);
    addRunDependency("idbfs_init");

    FS.syncfs(true, function (err) {
        if (err) {
            console.error("IDBFS load failed:", err);
        }
        removeRunDependency("idbfs_init");
    });
});
