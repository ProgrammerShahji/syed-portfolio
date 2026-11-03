@echo off
rem Deletes old, unused files from the first (3D/GSAP) version so that "npm run build" works.
del /q "src\components\CustomCursor.tsx"
del /q "src\components\Divider.tsx"
del /q "src\components\Heading.tsx"
del /q "src\components\Journey.tsx"
del /q "src\components\MagneticButton.tsx"
del /q "src\components\ParallaxText.tsx"
del /q "src\components\Preloader.tsx"
del /q "src\components\ProjectShowcase.tsx"
del /q "src\components\RotatingBadge.tsx"
del /q "src\components\SceneLayer.tsx"
del /q "src\components\ScrubText.tsx"
del /q "src\components\Section.tsx"
del /q "src\components\VelocitySkew.tsx"
del /q "src\hooks\useActiveSection.ts"
del /q "src\hooks\useReducedMotion.ts"
del /q "src\lib\gsap.ts"
del /q "src\scenes\HeroScene.tsx"
del /q "src\scenes\HeroSceneLoader.tsx"
del /q "src\scenes\SectionScene.tsx"
del /q "src\sections\AboutSection.tsx"
del /q "src\sections\ContactSection.tsx"
del /q "src\sections\ExperimentsSection.tsx"
del /q "src\sections\HeroSection.tsx"
del /q "src\sections\SkillsSection.tsx"
del /q "src\sections\WorkSection.tsx"
rmdir "src\scenes" 2>nul
rmdir "src\hooks" 2>nul
rmdir "src\lib" 2>nul
echo Done. Now run: npm install ^&^& npm run dev
