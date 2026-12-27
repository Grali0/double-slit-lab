# Double Slit Lab

An interactive Young's double slit experiment for physics teachers, in Arabic and English. It runs in any modern browser, works offline and needs no installation.

## Use it

Download the project and open `index.html`.

- Change the wavelength, slit separation, screen distance and slit width.
- Watch the fringes, the intensity curve and Δy update.
- Switch between Arabic and English with one button.
- Use the class questions to start a discussion.

## The physics

- Fringe spacing: `Δy = λL / d`
- Intensity: `I = cos²(πdy / λL) · sinc²(πay / λL)`, where `sinc(x) = sin(x) / x`

This is the far-field, small-angle model. The top view is an illustration and is not to scale. Screen colours are approximate.

## Development

There are no dependencies. With Node.js 20 or later, run the tests with:

    node --test

Contributions are welcome, especially new experiments, translations and corrections from teachers.

Built with the help of Claude.

---

<div dir="rtl">

## بالعربي

تجربة شقي يونك التفاعلية لمدرسي الفيزياء، بالعربية والإنجليزية. تعمل في المتصفح بدون إنترنت وبدون تنصيب.

للاستخدام: نزّل المشروع وافتح الملف `index.html`.

نرحب بالمساهمات، وخصوصاً التجارب الجديدة والترجمات وتصحيحات المدرسين.

</div>

## License

MIT
