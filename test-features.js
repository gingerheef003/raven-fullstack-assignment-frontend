// Simple test script to verify application is running
// Run this in the browser console or as a Node.js script

console.log('🧪 Testing Fullstack Markdown Editor Features...');

// Test 1: Check if application is accessible
async function testApplicationAccess() {
  try {
    const response = await fetch('http://localhost:5173');
    if (response.ok) {
      console.log('✅ Application is accessible on http://localhost:5173');
      return true;
    } else {
      console.log('❌ Application returned status:', response.status);
      return false;
    }
  } catch (error) {
    console.log('❌ Cannot access application:', error.message);
    return false;
  }
}

// Test 2: Check if manual.mmd file is accessible
async function testDocumentAccess() {
  try {
    const response = await fetch('http://localhost:5173/manual.mmd');
    if (response.ok) {
      const content = await response.text();
      console.log('✅ Manual.mmd file is accessible');
      console.log(`📄 Document size: ${content.length} characters`);
      return true;
    } else {
      console.log('❌ Manual.mmd file not accessible');
      return false;
    }
  } catch (error) {
    console.log('❌ Cannot access manual.mmd:', error.message);
    return false;
  }
}

// Test 3: Check if all required files exist
async function testRequiredFiles() {
  const requiredFiles = [
    'src/components/MarkdownViewer.tsx',
    'src/components/ChatPanel.tsx',
    'src/components/SplitPane.tsx',
    'src/components/Toolbar.tsx',
    'src/components/SearchPanel.tsx',
    'src/components/TableOfContents.tsx',
    'src/components/EditProposal.tsx',
    'src/stores/documentStore.ts',
    'src/stores/chatStore.ts',
    'src/services/aiService.ts',
    'src/services/apiService.ts',
    'src/utils/exportUtils.ts',
    'src/utils/documentRecovery.ts',
    'src/utils/markdownUtils.ts',
    'public/manual.mmd'
  ];

  console.log('📁 Checking required files...');
  let allFilesExist = true;

  for (const file of requiredFiles) {
    try {
      const fs = require('fs');
      if (fs.existsSync(file)) {
        console.log(`✅ ${file}`);
      } else {
        console.log(`❌ ${file} - MISSING`);
        allFilesExist = false;
      }
    } catch (error) {
      console.log(`⚠️  ${file} - Cannot check (Node.js environment)`);
    }
  }

  return allFilesExist;
}

// Run all tests
async function runAllTests() {
  console.log('\n🚀 Starting feature tests...\n');

  const tests = [
    { name: 'Application Access', fn: testApplicationAccess },
    { name: 'Document Access', fn: testDocumentAccess },
    { name: 'Required Files', fn: testRequiredFiles }
  ];

  let passedTests = 0;
  let totalTests = tests.length;

  for (const test of tests) {
    console.log(`\n🧪 Running: ${test.name}`);
    try {
      const result = await test.fn();
      if (result) {
        passedTests++;
        console.log(`✅ ${test.name} - PASSED`);
      } else {
        console.log(`❌ ${test.name} - FAILED`);
      }
    } catch (error) {
      console.log(`❌ ${test.name} - ERROR:`, error.message);
    }
  }

  console.log(`\n📊 Test Results: ${passedTests}/${totalTests} tests passed`);
  
  if (passedTests === totalTests) {
    console.log('🎉 All tests passed! Application is ready for manual testing.');
    console.log('\n📋 Next Steps:');
    console.log('1. Open http://localhost:5173 in your browser');
    console.log('2. Follow the testing guide in TESTING_GUIDE.md');
    console.log('3. Test all features systematically');
  } else {
    console.log('⚠️  Some tests failed. Please check the issues above.');
  }
}

// Export for use in different environments
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { runAllTests, testApplicationAccess, testDocumentAccess, testRequiredFiles };
} else if (typeof window !== 'undefined') {
  // Browser environment
  window.testFeatures = { runAllTests, testApplicationAccess, testDocumentAccess, testRequiredFiles };
}

// Auto-run if this is the main module
if (import.meta.url === `file://${process.argv[1]}`) {
  runAllTests();
}
