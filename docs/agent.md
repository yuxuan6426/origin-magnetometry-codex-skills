# origin-magnetometry-codex-skills · 检索与复用

[English](agent.en.md) · [README](../README.md) · [Pages](https://yuxuan6426.github.io/origin-magnetometry-codex-skills/) · [JSON](../agent.json)

C001 的 15 个点取自合成 DAT 的第 5 至 19 行，温度从 2 K 升至 30 K，磁场为 1000 Oe。样例质量来自 cases/catalog.json。

在仓库根目录运行以下命令。检索只读取任务元数据和选中的文件，不执行示例中的命令。 Python 3.10+

```sh
python scripts/reuse.py list
python scripts/reuse.py search mass
python scripts/reuse.py show mass
```

成功时返回一行 JSON，退出码 0。空搜索结果有效。未知任务或空查询返回 2，文件缺失或来源变化返回 1。错误写入标准错误流。用 `source.path` 和 `source.line` 标注本地出处。

## mass · 复算 2 mg 样品的首点

用样例给定的 2 mg 复算 C001 第 1 行，标明 DAT 原行和单位。

```sh
python scripts/reuse.py show mass
```

原始磁矩除以毫克质量，再乘 1000 得到 emu/g。合成样例首点为 2 × 10⁻⁵ emu。 [`skills/origin-mpms-import/scripts/mpms_core.py`](https://github.com/yuxuan6426/origin-magnetometry-codex-skills/blob/main/skills/origin-mpms-import/scripts/mpms_core.py#L228)

第 5 行对应 0.01 emu/g，原始磁矩同时保留。


## line · 核对采集顺序与源行号

找出 C001 对应的 DAT 行号范围，确认点数和采集方向。

```sh
python scripts/reuse.py show line
```

C001 的第一条记录在 DAT 第 5 行。空行和引号中的换行也计入物理行。 [`cases/synthetic/expected/source_rows.csv`](https://github.com/yuxuan6426/origin-magnetometry-codex-skills/blob/main/cases/synthetic/expected/source_rows.csv#L2)

原始行 5 至 19，15 点升温。整份文件为 41 条记录、3 段。

在根目录复核

```sh
python skills/origin-mpms-import/scripts/prepare_mpms.py inspect cases/synthetic/input/measurement.dat
```


## audit · 核对逐段表、宽表与 CSV

在已安装 requirements.txt 的环境中运行转换测试，区分通过和未运行的步骤。

```sh
python scripts/reuse.py show audit
```

从输入独立复算，与导出的 CSV、XLSX、单位和行号表逐项比对。 [`scripts/audit_package.py`](https://github.com/yuxuan6426/origin-magnetometry-codex-skills/blob/main/scripts/audit_package.py#L49)

截断表格或篡改单位时核验必须失败。此命令不启动 Origin。

在根目录复核

```sh
python -m unittest discover -s tests -v
```


## origin · 确认 Origin 绘图的运行边界

只读检查 OPJU 绘图与转换阶段的差异，指出什么证据才能证明原生交付。

```sh
python scripts/reuse.py show origin
```

适配器检查本次专属实例和回环端点，完整流程需安装 Origin。 [`scripts/owned_origin_bridge.py`](https://github.com/yuxuan6426/origin-magnetometry-codex-skills/blob/main/scripts/owned_origin_bridge.py#L45)

仅有 XLSX、CSV 或 OGS 不能证明 OPJU 已重开回读。

## 使用范围与维护

只在新目录写入结果。未知质量时保留原始 emu，不连接已有 Origin 工程。 表格复算可脱离 Origin。生成、重开 OPJU 和回读曲线需要完整仓库及已激活的 Windows Origin。此页只演示教学数据。

增加文件后更新交付清单，运行 scripts/check_delivery.py 与测试。

代码采用 MIT。教学数据与公开案例材料采用 CC BY 4.0，复用时注明 yuxuan6426、案例、来源和改动。
