String.prototype.hashCode = function () {
    var hash = 0, i, chr;
    if (this.length === 0) return hash;
    for (i = 0; i < this.length; i++) {
        chr = this.charCodeAt(i);
        hash = ((hash << 5) - hash) + chr;
        //hash |= 0; //转换为32位整数
        hash &= 0x7FFFFFFF; //转换为正整数
    }
    return hash;
};

Math.seededRandom = function (max, min) {
    max = max || 1;
    min = min || 0;
    Math.seed = (Math.seed * 9301 + 49297) % 233280;
    var rnd = Math.seed / 233280.0;
    return Math.floor(min + rnd * (max - min));
};

function getName(seed) {
    var familyNames = new Array(
        '调皮', '勇敢', '聪明', '好动', '好学', '敏捷', '开心', '可爱',
        '睿智', '强大', '冷静', '幸运', '优雅', '幽默', '神秘', '温柔',
        '暴躁', '贪吃', '懒洋洋', '勤劳', '冒失', '搞笑', '古怪', '狡黠',
        '热心', '冷酷', '机灵', '乐观', '天真', '臭屁', '认真脸', '时髦',
        '闪亮', '执着', '可怕', '疯狂', '幸福', '紧张', '霸气', '好奇',
        '勇猛', '纯真', '爱哭', '宅家', '叛逆', '懵懂', '笨笨', '机智'
    );
    var midNames = new Array(
        'の', '的'
    );
    var givenNames = new Array(
        '新之助', '美冴', '广志', '小葵', 
        '风间', '妮妮', '正男', '阿呆', '园长老大',
        '吉永老师', '松坂老师', '真冴', '小白', '梦冴',
        '黑矶', '小爱', '动感超人', '肥嘟嘟左卫门', '惠子',
        '上尾老师', '河村豹', '娜娜子', '可爱P'
    );
    Math.seed = seed.hashCode();
    var familyName = familyNames[Math.seededRandom(14, 0)];
    var midName = midNames[Math.seededRandom(2, 0)];
    var givenName = givenNames[Math.seededRandom(15, 0)];
    var fullName = familyName + midName + givenName;
    if (fullName && fullName.length < 2) fullName = '调皮的の野原新之助';

    return fullName;
}

exports.getName = getName;